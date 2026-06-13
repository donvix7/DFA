import AsyncStorage from "@react-native-async-storage/async-storage";
import { getWorkouts } from "./service";
const WORKOUT_KEY = "workout";
const USER_KEY = "user";
const ACTIVE_WORKOUT_KEY = "active_workout";
export const saveWorkouts = async (workout) => {
  try {
    const workouts = await getWorkouts();
    const newWorkout = {
      id: uuid.v4(),
      title: workout.name,
      duration: workout.duration,
      intensity: workout.intensity,
      tag: workout.tag,
      image: workout.image,

      createdAt: new Date().toISOString(),
    };

    await AsyncStorage.setItem(WORKOUT_KEY, JSON.stringify(newWorkout));
    return true;
  } catch (error) {
    console.error("Failed to save workouts:", error);
    return false;
  }
};
export const saveActiveWorkouts = async (item) => {
  try {
    const workout = {
      id: item.id,
      name: item.title,
      duration: item.duration,
      intensity: item.intensity,
      tag: item.tag,
      image: item.image,
      createdAt: new Date().toISOString(),
    };

    //const findWorkouts = await AsyncStorage.getItem(WORKOUT_KEY);
    // console.log("findWorkouts", findWorkouts);
    if (item) {
      //const parsedFindWorkouts = JSON.parse(item);
      console.log("parsedFindWorkouts", item);

      const res = await AsyncStorage.setItem(
        ACTIVE_WORKOUT_KEY,
        JSON.stringify(workout),
      );
      console.log("Active workouts saved", res);
      return res;
    } else {
      console.log("No workouts found");
      return null;
    }
  } catch (error) {
    console.error("Failed to save active workouts:", error);
    return null;
  }
};

export const createAccount = async (name, email, password) => {
  try {
    const user = {
      id: new Date().getTime() + email,
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    return user;
  } catch (error) {
    console.error("Failed to create account:", error);
    return null;
  }
};
export const login = async (email, password) => {
  try {
    const user = await AsyncStorage.getItem(USER_KEY);
    if (user) {
      const parsedUser = JSON.parse(user);
      if (parsedUser.email === email && parsedUser.password === password) {
        return user;
      }
    }
    return user;
  } catch (error) {
    console.error("Failed to login:", error);
    return null;
  }
};
