import React from "react";
import { MdCreate, MdDelete, MdOutlinePushPin } from "react-icons/md";
import moment from "moment";

const NoteCard = ({
  title,
  createDate,
  content,
  tags,
  isPinned,
  onPinNote,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="border rounded-xl p-5 bg-white/80 backdrop-blur-sm hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 ease-in-out">
      <div className="flex items-center justify-between">
        <div>
          <h6 className="text-lg font-semibold text-gray-900">{title}</h6>
          <span className="text-xs text-green-600">
            {moment(createDate).format("Do MMM YYYY")}
          </span>
        </div>
        <MdOutlinePushPin
          className={`icon-btn ${isPinned ? "text-blue-500" : "text-gray-300"}`}
          onClick={onPinNote}
        />
      </div>

      <p className="text-sm text-gray-700 mt-3 line-clamp-3 leading-5">
        {content}
      </p>

      <div className="mt-3 flex items-center justify-between">
        <div className="text-xs text-blue-600">
          {tags.map((item) => `#${item} `)}
        </div>
        <div className="flex items-center gap-2">
          <MdCreate
            className="icon-btn hover:text-green-500"
            onClick={onEdit}
          />
          <MdDelete
            className="icon-btn hover:text-red-500"
            onClick={onDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
