import { SetStateAction } from "react";
import { DoctorInformation, getDoctorById } from "../doctors";

export function BookButton({
  doctor_id,
  selectDoctor,
}: {
  doctor_id: number;
  selectDoctor: React.Dispatch<SetStateAction<DoctorInformation | undefined>>;
}) {
  const doctorInfo = getDoctorById(doctor_id);
  if (!doctorInfo) {
    throw new Error(`Doctor with id ${doctor_id} not found.`);
  }
  const handleClick = () => {
    console.log("Appointment Scheduled for doctor_id:", doctor_id);
    selectDoctor(doctorInfo);
  };

  return (
    <button
      onClick={handleClick}
      className="cursor-pointer mt-3 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-full shadow-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 transform hover:scale-[1.02] active:scale-100 dark:focus:ring-offset-zinc-800"
    >
      {/* Calendar Icon (Lucide style SVG) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mr-2 lucide lucide-calendar"
      >
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
      </svg>
      Meet with {doctorInfo?.name}
    </button>
  );
}
