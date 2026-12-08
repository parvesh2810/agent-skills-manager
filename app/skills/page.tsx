import Link from "next/link";
import { getSkills } from "./SKILL";

const SkillsPage = async () => {
    const skills = await getSkills();
    return (
        <section className="p-4 flex flex-col gap-4 mx-auto max-w-md">
            <h1>Skills</h1>
            <Link className="btn btn-primary self-end" href="/skills/create">
                Create Skill
            </Link>
            <ul className='menu'>
                {skills.map((skill) => (
                    <li key={skill.id}>
                        <Link href={`/skills/${skill.id}`}>
                            <h2>{skill.name}</h2>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default SkillsPage;