import Link from "next/link";
import { SKILLS } from "./SKILL";

const SkillsPage = () => {
    console.log("I am Skill Page");
    const skills = SKILLS;
    return (
        <div>
            <h1>Skills</h1>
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