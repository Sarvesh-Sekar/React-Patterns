import { dataStore } from "../data";

export default function Card() {
  const dataObj = new dataStore();
  const data = dataObj.getData();

  return (
    <div className="flex flex-col items-center justify-center gap-y-2">
      {data?.map((dataI, index) => {
        return (
          <>
            <div className="border-2 border-black">{dataI.name}</div>
            <div className="border-2 border-black">{dataI.password}</div>
          </>
        );
      })}
    </div>
  );
}
