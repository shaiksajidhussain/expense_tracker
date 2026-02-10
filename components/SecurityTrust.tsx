
import React from 'react';
import { ShieldCheck, Lock, Fingerprint, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';

const SecurityTrust: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center p-4 bg-emerald-500/10 rounded-3xl text-emerald-400 mb-4 border border-emerald-500/20">
          <ShieldCheck size={48} />
        </div>
        <h2 className="text-4xl font-bold text-white">Bank-Grade Security</h2>
        <p className="text-gray-400">Artha uses RBI-regulated Account Aggregator (AA) framework to securely fetch your financial data without ever knowing your passwords.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
        {[
          { icon: Lock, title: 'Read-Only Access', desc: 'Artha can only view your data. It cannot execute transactions or move your money.' },
          { icon: EyeOff, title: 'No Storage', desc: 'We do not store your raw bank statements. Data is analyzed on the fly for insights.' },
          { icon: Fingerprint, title: 'Biometric Login', desc: 'Your data is locked behind device-level authentication (FaceID / Fingerprint).' },
        ].map((item, idx) => (
          <div key={idx} className="glass p-8 rounded-3xl border-white/5 text-center">
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mx-auto mb-6">
              <item.icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="glass p-8 rounded-3xl border-emerald-500/20 mt-12">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Connected Entities
            <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full">ACTIVE</span>
          </h3>
          <button className="text-sm text-red-400 font-bold hover:underline">Revoke All Access</button>
        </div>

        <div className="space-y-4">
          {[
            { name: 'HDFC Bank (Account Aggregator)', status: 'Active', expiry: 'Nov 2024' },
            { name: 'SBI (via Setu AA)', status: 'Active', expiry: 'Jan 2025' },
            { name: 'Zerodha (via Console)', status: 'Connected', expiry: 'Dec 2023' },
            { name: 'Groww (via MFA)', status: 'Active', expiry: 'Permanent' },
          ].map((entity, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white">
                  {entity.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-medium">{entity.name}</div>
                  <div className="text-xs text-gray-500">Expires: {entity.expiry}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
                <CheckCircle2 size={16} />
                {entity.status}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-6 bg-blue-600/10 border border-blue-500/20 rounded-2xl flex items-start gap-4">
        <AlertCircle className="text-blue-400 shrink-0" size={24} />
        <div className="text-sm text-gray-300">
          <p className="font-bold text-white mb-1">RBI Consent Architecture</p>
          Artha is compliant with the India DPDP Act and the RBI Account Aggregator framework. Your data is your property. You can revoke access anytime with a single click.
        </div>
      </div>
    </div>
  );
};

export default SecurityTrust;
