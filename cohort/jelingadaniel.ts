interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Esinyen Jelinga",
    location: "Turkana, Kenya",
    goals: [
        "Become a skilled full-stack software engineer",
        "Improve my TypeScript and JavaScript skills",
        "Build real-world software applications"
    ],
    githubUrl: "https://github.com/jelingadaniel"
};

function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));