export type Skill = {
    id: string;
    name: string;
    description: string;
    category: string;
};

export let SKILLS: Skill[] = [
    {
        id: "1",
        name: "JavaScript",
        description: "A programming language for web development.",
        category: "Private"
    },
    {
        id: "2",
        name: "Paytomat",
        description: "A programming language for local development.",
        category: "Public"
    }
]

export async function getSkills() {
    return [...SKILLS];
}

export function addSkill(skill: Skill) {
    SKILLS = [...SKILLS, skill]
    console.log('Skills updated', SKILLS)
}