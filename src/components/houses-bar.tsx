import { HOUSES } from "../utils/houses";
import { useApp } from "../contexts/app-context";

export const HousesBar = () => {
  const { setHouse } = useApp();
  return (
    <>
      <div className="mx-auto shadow-md py-4 px-12">
        <div className="flex flex-col gap-y-8">
          <div className="grid grid-cols-4 gap-4">
            {Object.keys(HOUSES).map((house) => (
              <div
                className={`${
                  HOUSES[house as keyof typeof HOUSES].mainColor
                } rounded-md p-4 text-white text-lg cursor-pointer`}
                onClick={() => setHouse(house as keyof typeof HOUSES)}
              >
                {house}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
