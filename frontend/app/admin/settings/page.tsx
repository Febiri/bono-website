'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Save, 
    Settings as SettingsIcon,
    Globe,
    Shield,
    Image as ImageIcon
} from 'lucide-react';

export default function AdminSettings() {
    const [settings, setSettings] = useState<any>({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('site_settings')
            .select('*');
        
        if (!error && data) {
            const settingsObj = data.reduce((acc: any, item: any) => {
                acc[item.key] = item.value;
                return acc;
            }, {});
            setSettings(settingsObj);
        }
        setLoading(false);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setMessage(null);

        const updates = Object.entries(settings).map(([key, value]) => ({
            key,
            value,
            updated_at: new Date().toISOString()
        }));

        const { error } = await supabase
            .from('site_settings')
            .upsert(updates, { onConflict: 'key' });

        if (error) {
            setMessage('Error saving settings: ' + error.message);
        } else {
            setMessage('Settings saved successfully!');
        }
        setSaving(false);
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading settings...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <form onSubmit={handleSave} className="space-y-8">
                {/* General Settings */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <Globe className="w-6 h-6 text-ghana-green" />
                        <h2 className="text-xl font-bold text-gray-900">General Information</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Portal Name</label>
                            <input 
                                type="text" 
                                value={settings.site_name || ''}
                                onChange={(e) => setSettings({...settings, site_name: e.target.value})}
                                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Contact Email</label>
                            <input 
                                type="email" 
                                value={settings.contact_email || ''}
                                onChange={(e) => setSettings({...settings, contact_email: e.target.value})}
                                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Appearance */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <ImageIcon className="w-6 h-6 text-ghana-gold" />
                        <h2 className="text-xl font-bold text-gray-900">Appearance</h2>
                    </div>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Welcome Message (Hero)</label>
                            <textarea 
                                value={settings.hero_title || ''}
                                onChange={(e) => setSettings({...settings, hero_title: e.target.value})}
                                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none h-24"
                            />
                        </div>
                    </div>
                </div>

                {/* Security */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <Shield className="w-6 h-6 text-ghana-red" />
                        <h2 className="text-xl font-bold text-gray-900">System & Security</h2>
                    </div>
                    <div className="space-y-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                                type="checkbox" 
                                checked={settings.maintenance_mode === 'true'}
                                onChange={(e) => setSettings({...settings, maintenance_mode: e.target.checked ? 'true' : 'false'})}
                                className="w-5 h-5 rounded border-gray-300 text-ghana-green focus:ring-ghana-green"
                            />
                            <span className="text-sm font-medium text-gray-700">Enable Maintenance Mode</span>
                        </label>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button 
                        type="submit" 
                        disabled={saving}
                        className="btn-ghana-primary px-8 py-3 flex items-center gap-2 disabled:opacity-50"
                    >
                        <Save className="w-4 h-4" />
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    {message && (
                        <p className={`text-sm font-bold ${message.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>
                            {message}
                        </p>
                    )}
                </div>
            </form>
        </div>
    );
}
