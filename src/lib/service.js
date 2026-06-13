import AsyncStorage from "@react-native-async-storage/async-storage";

const workouts = [
  {
    id: "1",
    title: "Full Body Strength",
    duration: "60 mins",
    intensity: "High Intensity",
    tag: "Strength",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCfBGWrevWuHNnhkbhW-g7NQ-yK6pTusHy6SmRl7YHHuwnI9XzqC2whxWZvQvPK2qrLhqHiVEeSBZmiPm-R6HJGK9uVJlSnRmSZiXfp4AViBPmNG8Tcgo1FjrEsPI34JcxCrapTRHMzdt_HXEVY7hpRyNHIyR5PVGTeZBfQwKVfLvedD76Lr_-zAYL-jimeZGhgdOmlE6_zplu5NVhT79fsALSMyUzNanvwsWg6txBOHDjEZesQC9-iz8wvFClBmQ9BSTFhpXmYNfe",
  },
  {
    id: "2",
    title: "Lactate Threshold Run",
    duration: "45 mins",
    intensity: "Endurance",
    tag: "Cardio",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8bcHtllqa822nwhQWX7CLvf2wHW9asNA-K-VE0edC2UUIN3YfjE8jqjHPJR0oUX9UeHx5cQafp-PofXEvNTqixAYBAj7nJKZVjXOFkDfIyFgWfISN-1WyLtoRdJ8L_MIunfPtN27vsaHNM7UXp9AFKz2A6E_q5C0GYhhTJRPYYw-_iQuuxZ9c2nmzbKO77HF54v4Ev_rexYLvuPJLt13CPtvnka5FfjS0z18usagUb9YyPXV1ZbIh4CiXQKV4wBf5BOE5gkqN2cPt",
  },
  {
    id: "3",
    title: "HIIT Cardio Blaster",
    duration: "30 mins",
    intensity: "Extreme",
    tag: "HIIT",
    image:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: "4",
    title: "Yoga Flow & Recovery",
    duration: "40 mins",
    intensity: "Low Intensity",
    tag: "Mobility",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=300&auto=format&fit=crop",
  },
];
const WORKOUT_KEY = "workout";
const USER_KEY = "user";
const ACTIVE_WORKOUT_KEY = "active_workout";

export const getWorkouts = async () => {
  const savedWorkouts = await AsyncStorage.getItem(WORKOUT_KEY);
  return savedWorkouts ? JSON.parse(savedWorkouts) : workouts;
};
export const getActiveWorkouts = async () => {
  const activeWorkouts = await AsyncStorage.getItem(ACTIVE_WORKOUT_KEY);
  return activeWorkouts ? JSON.parse(activeWorkouts) : [];
};

export const getProfile = async () => {
  const profile = await AsyncStorage.getItem(USER_KEY);
  return profile ? JSON.parse(profile) : null;
};
