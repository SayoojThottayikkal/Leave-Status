import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createLeave, fetchLeaves } from "../redux/leaveSlice";
import { Link } from "react-router-dom";
import { CircleUser, Calendar, FileText, UserCheck } from "lucide-react";
import LeaveRequestModal from "../components/LeaveRequestModal";
import Navbar from "../components/Navbar";

const LeavelistPage = () => {
  const { leaves } = useSelector((s) => s.leaves);
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchLeaves());
  }, [dispatch]);

  const handleRequestSubmit = (formData) => {
    dispatch(createLeave(formData));
    dispatch(fetchLeaves());
  };

  return (
    <>
      <Navbar />
      <div className="p-6 bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-700">
            Leave Requests{" "}
            <span className="text-sm text-gray-500 font-normal">
              ({leaves?.count || 0})
            </span>
          </h2>

          {user?.role === "employee" && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2 bg-indigo-600 text-white text-sm rounded-lg shadow hover:bg-indigo-700 transition"
            >
              + Request Leave
            </button>
          )}
        </div>

        <div className="space-y-4">
          {leaves.leaves?.length > 0 ? (
            leaves.leaves.map((lv, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md border border-gray-100 p-4 hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    {lv.employeeId?.profileImage ? (
                      <img
                        src={`http://localhost:5001/uploads/${lv.employeeId?.profileImage
                          .replace(/^src\\uploads\\/, "")
                          .replace(/\\/g, "/")}`}
                        alt={lv.employeeId?.name}
                        className="w-12 h-12 rounded-full border"
                      />
                    ) : (
                      <CircleUser className="w-12 h-12 text-gray-300" />
                    )}
                    <div>
                      <Link
                        to={`/leaves/${lv._id}`}
                        className="text-lg font-semibold text-indigo-600 hover:underline"
                      >
                        {lv.employeeId?.name || "—"}
                      </Link>
                      <p className="text-sm text-gray-500">
                        {lv.employeeId?.role || "Employee"}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      lv.status === "approved"
                        ? "bg-green-100 text-green-600"
                        : lv.status === "rejected"
                        ? "bg-red-100 text-red-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {lv.status}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>
                      <strong>From:</strong>{" "}
                      {new Date(lv.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>
                      <strong>To:</strong>{" "}
                      {new Date(lv.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <UserCheck size={16} />
                    <span>
                      <strong>Approver:</strong> {lv.currentApprover || "—"}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2 text-gray-700 text-sm">
                  <FileText size={16} className="text-indigo-500 mt-0.5" />
                  <p className="break-words">{lv.reason}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500 py-10 bg-white rounded-xl shadow-sm">
              No leave requests found.
            </div>
          )}
        </div>

        <LeaveRequestModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleRequestSubmit}
        />
      </div>
    </>
  );
};

export default LeavelistPage;
