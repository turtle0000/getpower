import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const payload = await request.json();
        const targetUrl = payload.targetUrl;

        if (!targetUrl) {
            return NextResponse.json({ status: "error", message: "Missing targetUrl in payload" }, { status: 400 });
        }

        // Remove targetUrl from the payload that gets sent to Google Apps Script
        const { targetUrl: _, ...googlePayload } = payload;

        // Perform the request server-side to bypass browser CORS / AdBlock
        const response = await fetch(targetUrl, {
            method: "POST",
            body: JSON.stringify(googlePayload),
            headers: {
                "Content-Type": "text/plain;charset=utf-8" // GAS handles text/plain optimally without complex preflight
            }
        });

        // Parse and return the response from Google Apps Script
        const rawText = await response.text();
        
        if (!response.ok) {
            return NextResponse.json({ 
                status: "error", 
                message: `Google Apps Script returned HTTP ${response.status}`, 
                raw: rawText.substring(0, 500) 
            }, { status: response.status });
        }

        try {
            const data = JSON.parse(rawText);
            return NextResponse.json(data);
        } catch (e) {
            // Check if the response looks like a "Request Entity Too Large" error
            if (rawText.includes("Request Entity Too Large") || response.status === 413) {
                return NextResponse.json({ 
                    status: "error", 
                    message: "檔案體積過大 (超過 4.5MB 限制)，請嘗試壓縮或縮小檔案後再上傳。"
                }, { status: 413 });
            }

            // If it's not JSON, it might be an HTML error page or a redirect
            return NextResponse.json({ 
                status: "error", 
                message: "Google 伺服器回應格式錯誤，請稍後再試。",
                raw: rawText.substring(0, 500) 
            });
        }
    } catch (e: any) {
        return NextResponse.json({ status: "error", message: e.message || String(e) }, { status: 500 });
    }
}

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const targetUrl = searchParams.get("targetUrl");

        if (!targetUrl) {
            return NextResponse.json({ status: "error", message: "Missing targetUrl parameter" }, { status: 400 });
        }

        // Add a timestamp cache buster
        const cacheBusterUrl = new URL(targetUrl);
        cacheBusterUrl.searchParams.append("t", Date.now().toString());

        // Perform the request server-side
        const response = await fetch(cacheBusterUrl.toString(), {
            method: "GET",
        });

        const rawText = await response.text();
        let data;
        try {
            data = JSON.parse(rawText);
        } catch (e) {
            return NextResponse.json({ status: "success", raw: rawText });
        }

        return NextResponse.json(data);
    } catch (e: any) {
        return NextResponse.json({ status: "error", message: e.message || String(e) }, { status: 500 });
    }
}
