import { getSkills, SKILLS } from "../SKILL";
import { notFound } from "next/navigation";

type Props = { params: { id: string } };

export const instant = false

export default async function SkillsDetailsPage({ params }: Props) {
    const { id } = await params;
    const skills = await getSkills();
    const skill = skills.find((skill) => skill.id === id);
    if (!skill) return notFound();

    return (
        <div className="mt-4 flex flex-col gap-4 mx-auto max-w-md">
            <p>Id: {skill.id}</p>
            <h1>Name: {skill.name}</h1>
            <p>Description: {skill.description}</p>
            <p>Category: {skill.category}</p>
        </div>
    );
}