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
    await new Promise((resolve) => setTimeout(() => resolve(null), 5000));
    return [...SKILLS];
}

export async function addSkill(skill: Skill) {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    SKILLS = [...SKILLS, skill]
    console.log('Skills updated', SKILLS)
}