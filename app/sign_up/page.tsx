"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";


export default function SignUpPage(){
	const[ email, setEmail ] = useState("");
	const[ password, setPassword ] = useState("");
	const[ submitting, setSubmitting ] = useState<boolean>(false);
	const[ errorMessage, setErrorMessage ] = useState<string | null>(null);
	const[ noticeMessage, setNoticeMessage] = useState<string | null>(null);

	const supabase = createClient();
	const router = useRouter();

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>){
		event.preventDefault();

		setSubmitting(true);
		setErrorMessage(null);
		setNoticeMessage(null);

		try{
			const{ data, error } = await supabase.auth.signUp({email, password, options:{ emailRedirectTo: `${window.location.origin}/auth/callback`}});

			if(error){
				setErrorMessage(error.message);
				return;
			}

			if(!data.session){
				setNoticeMessage("Account has been created, check your email to verify your account");
				return;
			}
			router.push("/dashboard");
			router.refresh();
		}finally{
			setSubmitting(false)
		}
	}
	return (
		<main className="bg-grid flex flex-1 items-center justify-center px-4 py-12">
			<div className="relative w-full max-w-sm bg-background p-8">
				{/* 四个角的 L 形角标 */}
				<span aria-hidden className="absolute left-0 top-0 h-3 w-3 border-l border-t border-foreground" />
				<span aria-hidden className="absolute right-0 top-0 h-3 w-3 border-r border-t border-foreground" />
				<span aria-hidden className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-foreground" />
				<span aria-hidden className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-foreground" />

				<div className="flex items-baseline justify-between">
					<h1 className="font-mono text-sm uppercase tracking-[0.2em]">Create account</h1>
					<span className="font-mono text-xs text-neutral-400">02 / 02</span>
				</div>
				<div className="-mx-8 mt-4 border-t border-neutral-200 dark:border-neutral-800" />
				<p className="mt-4 text-sm text-neutral-500">Start with your email and a password.</p>

				<form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
					<label className="flex flex-col gap-2">
						<span className="flex gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
							<span className="text-neutral-400">01</span>Email
						</span>
						<input
							className="border-0 border-b border-neutral-300 bg-transparent py-2 text-sm text-foreground outline-none transition-[border-color,box-shadow] focus:border-foreground focus:shadow-[0_1px_0_0_var(--foreground)] disabled:opacity-50 dark:border-neutral-700"
							type="email"
							autoComplete="email"
							value={email}
							onChange={(event) => setEmail(event.target.value)}
							disabled={submitting}
							required
						/>
					</label>

					<label className="flex flex-col gap-2">
						<span className="flex gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
							<span className="text-neutral-400">02</span>Password
						</span>
						<input
							className="border-0 border-b border-neutral-300 bg-transparent py-2 text-sm text-foreground outline-none transition-[border-color,box-shadow] focus:border-foreground focus:shadow-[0_1px_0_0_var(--foreground)] disabled:opacity-50 dark:border-neutral-700"
							type="password"
							autoComplete="new-password"
							value={password}
							onChange={(event) => setPassword(event.target.value)}
							disabled={submitting}
							required
						/>
					</label>

					{errorMessage ? (
						<p className="border-l border-red-500 pl-3 text-sm text-red-600" role="alert">
							{errorMessage}
						</p>
					) : null}
					{noticeMessage ? (
						<p className="border-l border-emerald-500 pl-3 text-sm text-emerald-600" role="status">
							{noticeMessage}
						</p>
					) : null}

					<button
						type="submit"
						disabled={submitting}
						className="group mt-2 flex items-center justify-between border border-foreground px-4 py-3 text-sm font-medium transition-colors hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-foreground"
					>
						<span>{submitting ? "Creating account..." : "Create account"}</span>
						<span aria-hidden className="font-mono transition-transform group-hover:translate-x-0.5">→</span>
					</button>
				</form>

				<div className="-mx-8 mt-8 flex items-center justify-between border-t border-neutral-200 px-8 pt-5 text-sm dark:border-neutral-800">
					<span className="text-neutral-500">Have an account?</span>
					<Link
						href="/sign_in"
						className="font-mono text-xs uppercase tracking-[0.15em] underline-offset-4 hover:underline"
					>
						Sign in →
					</Link>
				</div>
			</div>
		</main>
	);
}
