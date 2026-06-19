import { hasSupabaseConfig, supabase } from './supabase';

/**
 * Getpower Website - Data Sync Utility
 * 
 * 採用與 System 專案一致的「app_sync」結構，
 * 方便將官網的 JSON 資料遷移至雲端。
 */

export async function pushDataToCloud(key: string, data: unknown) {
    if (!hasSupabaseConfig || !supabase) return;

    try {
        const { error } = await supabase
            .from('app_sync')
            .upsert({ id: key, content: data }, { onConflict: 'id' });

        if (error) throw error;
        return { success: true };
    } catch (error) {
        console.error(`Error syncing ${key} to Supabase:`, error);
        return { success: false, error };
    }
}

export async function fetchDataFromCloud(key: string) {
    if (!hasSupabaseConfig || !supabase) return null;

    try {
        const { data, error } = await supabase
            .from('app_sync')
            .select('content')
            .eq('id', key)
            .single();

        if (error) {
            if (error.code === 'PGRST116') return null; // Record not found
            throw error;
        }

        return data.content;
    } catch (error) {
        console.error(`Error fetching ${key} from Supabase:`, error);
        return null;
    }
}
