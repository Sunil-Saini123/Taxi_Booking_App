import { FaAngleDown, FaUser } from "react-icons/fa6";
import { vehicleImages } from "../constants/vehicleImages";

export default function VehiclePanel({
  setVehiclepanel,
  setConfirmRidePanel,
  ride,
  setfare,
  setimg,
  setvehicleType
}) {
  return (
    <>
      <div className="flex justify-between items-center">
        <h4 className="text-3xl font-semibold">Choose a Vehicle</h4>
        <FaAngleDown
          className="text-2xl"
          onClick={() => {
            setVehiclepanel(false);
          }}
        />
      </div>

      <div
        onClick={() => {
          setConfirmRidePanel(true);
          setfare(ride?.fare?.taxi);
          setimg(vehicleImages.taxi);
          setvehicleType("taxi")
        }}
        className="flex w-full justify-between items-center mt-5 pr-3 py-3 border-2 border-gray-400 active:border-black rounded-xl"
      >
        <img
          className="h-16"
          src={vehicleImages.taxi}
          alt="Taxi"
        />
        <div className="w-[60%] ">
          <h3 className="text-lg font-semibold">
            TaxiGo <FaUser className="inline pb-1" />4
          </h3>
          <h3 className="text-sm font-semibold">
            {ride?.time?.taxi} mins Away
          </h3>
          <p className="text-xs font-medium text-gray-500">
            Affordable, Comfortable rides
          </p>
        </div>
        <h4 className="text-lg font-bold">₹{ride?.fare?.taxi}</h4>
      </div>

      <div
        onClick={() => {
          setConfirmRidePanel(true);
          setfare(ride.fare.moto);
          setimg(vehicleImages.moto);
          setvehicleType("moto")
        }}
        className="flex w-full justify-between items-center mt-5 pr-3 py-3 border-2 border-gray-400 active:border-black rounded-xl"
      >
        <img
          className="h-16"
          src={vehicleImages.moto}
          alt="Motorcycle"
        />
        <div className="w-[60%] ">
          <h3 className="text-lg font-semibold">
            Moto <FaUser className="inline pb-1" />1
          </h3>
          <h3 className="text-sm font-semibold">
            {ride?.time?.moto} mins Away
          </h3>
          <p className="text-xs font-medium text-gray-500">
            Affordable, Comfortable rides
          </p>
        </div>
        <h4 className="text-lg font-bold">₹{ride?.fare?.moto}</h4>
      </div>

      <div
        onClick={() => {
          setConfirmRidePanel(true);
          setfare(ride.fare.auto);
          setimg(vehicleImages.auto);
          setvehicleType("auto")
        }}
        className="flex w-full justify-between items-center mt-5 pr-3 py-3 border-2 border-gray-400 active:border-black rounded-xl"
      >
        <img
          className="h-14 ml-3"
          src={vehicleImages.auto}
          alt="Auto rickshaw"
        />
        <div className="w-[60%] ml-3">
          <h3 className="text-lg font-semibold">
            Auto <FaUser className="inline pb-1" />3
          </h3>
          <h3 className="text-sm font-semibold">
            {ride?.time?.auto} mins Away
          </h3>
          <p className="text-xs font-medium text-gray-500">
            Affordable, Comfortable rides
          </p>
        </div>
        <h4 className="text-lg font-bold">₹{ride?.fare?.auto}</h4>
      </div>
    </>
  );
}
