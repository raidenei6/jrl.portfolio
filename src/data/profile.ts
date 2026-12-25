export interface ProfileData {
  displayName: string;
  professionalTitle: string;
  shortIntroduction: string;
  aboutDescription: string;
  education: Array<{
    qualification: string;
    institution: string;
    period: string;
  }>;
  email: string;
  githubProfile: string;
  resumeFile: string | null;
  availabilityStatus: string;
  socialLinks: Record<string, string>;
}

export const profile: ProfileData = {
  displayName: "James Ryan A. Lopez",
  professionalTitle: "Computer Science Student & Aspiring Software Developer",
  shortIntroduction:
    "I build Android and web applications while studying Computer Science at Bohol Island State University.",
  aboutDescription:
    "I am a Computer Science student at Bohol Island State University - Clarin Campus. Through my studies, I have built Android and computer applications and completed a thesis project involving a convolutional neural network. I am interested in artificial intelligence, programming, systems, and networking.",
  education: [
    {
      qualification: "Bachelor of Science in Computer Science",
      institution: "Bohol Island State University, Clarin Campus",
      period: "2023–2027",
    },
  ],
  email: "lopezjamesryan6@gmail.com",
  githubProfile: "https://github.com/raidenei6",
  resumeFile: null,
  availabilityStatus: "Seeking a position",
  socialLinks: {},
};
