import { hasSupabaseConfig, supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

// 強制 Next.js 不要快取此 API 路由的結果，每次請求都必須實時執行
export const dynamic = 'force-dynamic';

export async function GET() {
  if (!hasSupabaseConfig || !supabase) {
    return NextResponse.json({
      success: true,
      skipped: true,
      timestamp: new Date().toISOString(),
      message: 'Supabase credentials missing. Keep-alive skipped.',
    });
  }

  try {
    // 透過讀取 app_sync 資料表的單一欄位，觸發資料庫活動以保持 Supabase 活躍
    const { data, error } = await supabase
      .from('app_sync')
      .select('id')
      .limit(1);

    if (error) {
      throw error;
    }

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      message: 'Supabase pinged successfully',
      data
    });
  } catch (error: any) {
    console.error('Keep-alive ping failed:', error);
    return NextResponse.json(
      {
        success: false,
        timestamp: new Date().toISOString(),
        error: error.message || error
      },
      { status: 500 }
    );
  }
}
