import { SignIn } from "@clerk/nextjs"

export default function Login() {
  return (
      <div className="h-full flex justify-center items-center">
          <SignIn />
      </div>
  )
}

