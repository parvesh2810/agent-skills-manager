"use client";

import { useActionState } from "react";
import { createskill as createSkill } from "@/app/action/skill";

const initialState = {
    message: "",
};

export default function NewSkillPage() {
    const [state, formAction, pending] = useActionState(createSkill, initialState);

    return (
        <form action={formAction} className="mt-4 flex flex-col gap-4 mx-auto max-w-md">
            <input placeholder="Name" name="name" className="input input-bordered w-full" />
            <textarea
                placeholder="Description"
                name="description"
                rows={3}
                className="input input-bordered w-full"
            />
            <input placeholder="Category" name="category" className="input input-bordered w-full" />

            <p aria-live="polite" className="text-red-500">
                {state?.message}
            </p>

            <button disabled={pending} className="btn btn-primary self-center">
                {pending ? "Creating..." : "Create Skill"}
            </button>
        </form>
    );
}