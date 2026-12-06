import Link from "next/link";
import { getSkills } from "./SKILL";

const SkillsPage = async () => {
    const skills = await getSkills();
    return (
        <div>
            <h1>Skills</h1>
            <Link href="/skills/create">
                <button className="btn btn-primary">Create Skill</button>
            </Link>
            <br />
            <br />
            <ul>
                {skills.map((skill) => (
                    <li key={skill.id}>
                        <Link href={`/skills/${skill.id}`}>
                            <h2>{skill.name}</h2>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default SkillsPage;