import { useState } from "react";
import DatePicker from "react-datepicker";
import { CalendarDays, X } from "lucide-react";
import "react-datepicker/dist/react-datepicker.css";

const Data = () => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  return (
    <div className='flex items-center gap-6'>
      <div className='flex items-center h-10 border-2 border-[#DEDEDE] rounded-sm overflow-hidden max-h-7'>
        <DatePicker
          placeholderText='from'
          selected={startDate}
          onChange={(date: Date | null) => setStartDate(date)}
          className='h-full w-32 px-3 text-[#636264] outline-none'
        />

        <div className='h-full px-1 bg-[#EBEBEB] border-l border-[#DEDEDE] flex items-center justify-center'>
          <CalendarDays className='w-6 h-6 text-[#636264]' strokeWidth={1.5} />
        </div>
        <button
          type='button'
          onClick={() => setStartDate(null)}
          className='h-full px-1 bg-[#EBEBEB] border-l border-[#DEDEDE] hover:bg-gray-300 transition flex items-center justify-center'
        >
          <X className='w-6 h-6 text-[#636264]' strokeWidth={2} />
        </button>
      </div>

      <div className='flex items-center h-10 border-2 border-[#DEDEDE] rounded-sm overflow-hidden max-h-7'>
        <DatePicker
          placeholderText='to'
          selected={endDate}
          onChange={(date: Date | null) => setEndDate(date)}
          className='h-full w-32 px-3 text-[#636264] outline-none'
        />
        <div className='h-full px-1 bg-[#EBEBEB] border-l border-[#DEDEDE] flex items-center justify-center'>
          <CalendarDays className='w-6 h-6 text-[#636264]' strokeWidth={1.5} />
        </div>
        <button
          type='button'
          onClick={() => setEndDate(null)}
          className='h-full px-1 bg-[#EBEBEB] border-l border-[#DEDEDE] hover:bg-gray-300 transition flex items-center justify-center'
        >
          <X className='w-6 h-6 text-[#636264]' strokeWidth={2} />
        </button>
      </div>
    </div>
  );
};

export default Data;
