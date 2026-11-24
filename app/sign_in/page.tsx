"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignInPage(){
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [submitting, setSubmitting] = useState<boolean>();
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
	return(    
		<main style={{ padding: 24, maxWidth: 420 }}>
	      <h1>Sign in</h1>

	      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
	        <label>
	          Email
	          <input
	            type="email"
	            autoComplete="email"
	            value={email}
	            onChange={(event) => setEmail(event.target.value)}
	            disabled={submitting}
	            required
	          />
	        </label>

	        <label>
	          Password
	          <input
	            type="password"
	            autoComplete="current-password"
	            value={password}
	            onChange={(event) => setPassword(event.target.value)}
	            disabled={submitting}
	            required
	          />
	        </label>

	        {errorMessage ? (
	          <p style={{ color: "crimson" }} role="alert">{errorMessage}</p>
	        ) : null}

	        <button type="submit" disabled={submitting}>
	          {submitting ? "Signing in..." : "Sign in"}
	        </button>
	      </form>

	      <p>Need an account? <Link href="/sign_up">Create account</Link></p>
	    </main>
  );
}


