import { SAMPLE_USERS } from '../data/mockData';
import { User } from '../types/policy';

interface SignInViewProps {
  onSignIn: (user: User) => void;
}

export function SignInView({ onSignIn }: SignInViewProps) {
  return (
    <div className="max-w-[440px] mx-auto mt-10 px-4">
      <section className="bg-white border border-slate-200 rounded-md p-6">
        <h1 className="text-base font-semibold text-slate-900">Sign in to PolicyDesk</h1>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
          Choose a sample employee account to access company policy documents for your department.
        </p>

        <div className="mt-5 space-y-2.5">
          {SAMPLE_USERS.map((sampleUser) => (
            <button
              key={sampleUser.id}
              type="button"
              onClick={() => onSignIn(sampleUser)}
              className="w-full text-left px-4 py-3 border border-slate-300 rounded hover:border-[#0b5470] hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-slate-900">
                  {sampleUser.name}
                </span>
                <span className="text-xs text-[#0b5470] font-medium">Sign in</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {sampleUser.email} ({sampleUser.role}) · {sampleUser.department}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
