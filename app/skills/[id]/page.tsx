import { getSkills, SKILLS } from "../SKILL";

type Props = { params: { id: string } };

export const instant = false

export default async function SkillsDetailsPage({ params }: Props) {
    const { id } = await params;
    const skills = await getSkills();
    const skill = skills.find((skill) => skill.id === id);
    if (!skill) return <p>Skill not found</p>;

    return (
        <div>
            <p>Id: {skill.id}</p>
            <h1>Name: {skill.name}</h1>
            <p>Description: {skill.description}</p>
            <p>Category: {skill.category}</p>
        </div>
    );
}