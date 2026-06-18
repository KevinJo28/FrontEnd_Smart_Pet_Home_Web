import Food from "../assets/pet-food.png";
import Rewards from "../assets/reward.png";
import Water from "../assets/dispenser.png";
import Door from "../assets/door.png";
import BallLauncher from "../assets/ball.png";
import Temperature from "../assets/temperature-sensor.png";
import Activity from "../assets/cctv-camera.png";
import Communication from "../assets/microfono-de-estudio.png";

export const getDeviceImage = (type) => {
  const images = {
    food_dispenser: Food,
    water_dispenser: Water,
    reward_dispenser: Rewards,
    smart_door: Door,
    ball_launcher: BallLauncher,
    activity_monitor: Activity,
    temperature_sensor: Temperature,
    pet_communicator: Communication,
  };

  return images[type];
};


