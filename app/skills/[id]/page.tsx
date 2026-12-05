import { Suspense } from "react";
import { SKILLS } from "../SKILL";

type Props = { params: Promise<{ id: string }> };

export default function SkillsDetailsPage({ params }: Props) {
    return (
        <Suspense fallback={<div></div>}>
            <SkillDetails params={params} />
        </Suspense>
    );
}
// Dynamic part: awaits params and streams in
async function SkillDetails({ params }: Props) {
    const { id } = await params;
    const skill = SKILLS.find((skill) => skill.id === id);
    console.log("I am Skill Details Page Dynamic Part", { id, skill });

    if (!skill) return <p>Skill not found</p>;

    return (
        <div>
            <p>Id: {skill.id}</p>
            <h1>Name: {skill.name}</h1>
            <p>Description: {skill.description}</p>
        </div>
    );
}
