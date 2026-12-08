type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ActivityAlbum = {
  title: string;
  description: string;
  photos: Photo[];
};

function photo(folder: string, index: number, alt: string, width: number, height: number): Photo {
  return { src: `/activities/${folder}/photo-${index}.webp`, alt, width, height };
}

export const activityGroups: { title: string; albums: ActivityAlbum[] }[] = [
  {
    title: "Hackathons",
    albums: [
      {
        title: "Dumbledoor",
        description: "Smart access control prototype and first runner-up at the 2025 IoT Hackathon.",
        photos: [
          photo("dumbledoor", 1, "Working on the Dumbledoor hardware prototype", 810, 1080),
          photo("dumbledoor", 2, "Close-up of the wired ESP32-CAM board", 810, 1080),
        ],
      },
      {
        title: "Solar-powered Fan",
        description: "A solar-powered fan prototype with a web dashboard for remote control.",
        photos: [
          photo("solar-fan", 2, "Solar-powered fan mounted under a pavilion roof", 810, 1080),
          photo("solar-fan", 1, "Wiring and controller beside the mounted fan", 608, 1080),
          photo("solar-fan", 3, "Prototype at the pavilion with its solar panel in the foreground", 810, 1080),
          photo("solar-fan", 4, "Close-up of the prototype’s controller board", 1280, 960),
        ],
      },
    ],
  },
  {
    title: "Music",
    albums: [
      {
        title: "IT3K Festival 20th",
        description: "Saxophone performance and moments with the band at the festival.",
        photos: [
          photo("it3k-festival", 3, "Band group photo at the festival", 1280, 960),
          photo("it3k-festival", 2, "Black-and-white photo of a saxophone performance", 720, 1080),
          photo("it3k-festival", 1, "Festival award photo", 810, 1080),
        ],
      },
      {
        title: "Music Instructor",
        description: "Teaching and rehearsing with student musicians.",
        photos: [
          photo("music-instructor", 1, "Student musicians rehearsing in a music classroom", 1280, 959),
          photo("music-instructor", 2, "Music students seated in a circle during rehearsal", 1280, 959),
          photo("music-instructor", 3, "A second view of the student music rehearsal", 1280, 959),
        ],
      },
      {
        title: "Wind Ensemble",
        description: "Onstage performances with the wind ensemble.",
        photos: [
          photo("wind-ensemble", 1, "Saxophone performance under purple stage lighting", 1280, 854),
          photo("wind-ensemble", 2, "Saxophone players performing together with sheet music", 1280, 854),
        ],
      },
    ],
  },
];
