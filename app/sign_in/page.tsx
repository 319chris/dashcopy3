"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignInPage(){
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const supabase = createClient();
	const router = useRouter();

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>){
		event.preventDefault();

		setSubmitting(true);
		setErrorMessage(null);

		try{
			const {error} = await supabase.auth.signInWithPassword({email, password});

			if(error){
				setErrorMessage(error.message);
				return;
			}

			router.push("/dashboard")
			router.refresh();
		}finally{
			setSubmitting(false);
		}
	}
	return (
		<main className="flex flex-1 items-center justify-center px-4 py-12">
			<div className="w-full max-w-sm rounded-lg border border-neutral-200 p-8 dark:border-neutral-800">
				<h1 className="text-xl font-medium tracking-tight">Sign in</h1>
				<p className="mt-1 text-sm text-neutral-500">Welcome back.</p>

				<form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
					<label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-neutral-500">
						Email
						<input
							className="border-0 border-b border-neutral-300 bg-transparent py-2 text-sm normal-case tracking-normal text-foreground outline-none transition-colors focus:border-foreground disabled:opacity-50 dark:border-neutral-700"
							type="email"
							autoComplete="email"
							value={email}
							onChange={(event) => setEmail(event.target.value)}
							disabled={submitting}
							required
						/>
					</label>

					<label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-neutral-500">
						Password
						<input
							className="border-0 border-b border-neutral-300 bg-transparent py-2 text-sm normal-case tracking-normal text-foreground outline-none transition-colors focus:border-foreground disabled:opacity-50 dark:border-neutral-700"
							type="password"
							autoComplete="current-password"
							value={password}
							onChange={(event) => setPassword(event.target.value)}
							disabled={submitting}
							required
						/>
					</label>

					{errorMessage ? (
						<p className="border-l-2 border-red-500 pl-3 text-sm text-red-600" role="alert">
							{errorMessage}
						</p>
					) : null}

					<button
						type="submit"
						disabled={submitting}
						className="mt-2 rounded-md border border-foreground py-2.5 text-sm font-medium transition-colors hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-50"
					>
						{submitting ? "Signing in..." : "Sign in"}
					</button>
				</form>

				<p className="mt-6 text-center text-sm text-neutral-500">
					Need an account?{" "}
					<Link href="/sign_up" className="text-foreground underline underline-offset-4 hover:no-underline">
						Create account
					</Link>
				</p>
			</div>
		</main>
	);
}
