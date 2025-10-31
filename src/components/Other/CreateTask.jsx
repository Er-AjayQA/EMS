export const CreateTask = () => {
  return (
    <div className="p-5 mt-7 bg-[#1c1c1c] rounded">
      <form className="w-full flex items-start justify-between flex-wrap">
        <div className="w-1/2">
          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Task Title</h3>
            <input
              type="text"
              placeholder="Make a ui design"
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
            />
          </div>
          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Date</h3>
            <input
              type="date"
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4   olor-scheme:dark] 
               [&::-webkit-calendar-picker-indicator]:invert 
               [&::-webkit-calendar-picker-indicator]:cursor-pointer[c"
            />
          </div>

          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Assign to</h3>
            <input
              type="text"
              placeholder="Employee name"
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
            />
          </div>

          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Category</h3>
            <input
              type="text"
              placeholder="design, dev, etc.."
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
            />
          </div>
        </div>

        <div className="w-1/2 flex flex-col items-start">
          <h3 className="mb-0.5 text-sm text-gray-300">Description</h3>
          <textarea
            name=""
            id=""
            cols={30}
            rows={10}
            className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
          ></textarea>

          <button className="relative w-full outline-none border-none bg-emerald-500 border-2 border-emerald-600 rounded py-2 px-5 text-xl overflow-hidden button-slider-effect">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};
