import React from "react";
import { useDispatch } from "react-redux";
import { approveLeave, fetchLeaveById, rejectLeave } from "../redux/leaveSlice";
import StageNode from "./StageNode";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const rolePositions = {
  employee: { left: "80px", top: "250px", name: "Employee" },
  teamLead: { left: "250px", top: "200px", name: "Team Lead" },
  projectLead: { left: "440px", top: "120px", name: "Project Lead" },
  HR: { left: "640px", top: "200px", name: "HR" },
  CEO: { left: "830px", top: "120px", name: "CEO" },
};

export default function LeavePanel({ leaveData, currentUser }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const leave = leaveData;
  const flow = ["employee", "teamLead", "projectLead", "HR", "CEO"];

  const getStageStatus = (role) => {
    const approval = leave.approvals?.find((a) => a.role === role);
    if (approval) {
      if (approval.action === "approved") return "completed";
      if (approval.action === "rejected") return "rejected";
    }
    if (leave.status?.toLowerCase() === "approved") return "completed";
    if (leave.status?.toLowerCase() === "rejected") return "upcoming";
    if (role === leave.currentApprover) return "current";
    const flowIdx = flow.indexOf(role);
    const currentIdx = flow.indexOf(leave.currentApprover);
    if (flowIdx < currentIdx) return "completed";
    return "upcoming";
  };

  const isCurrentApprover =
    currentUser && currentUser.role === leave?.currentApprover;

  const handleApprove = async () => {
    try {
      await dispatch(approveLeave({ id: leave._id })).unwrap();
      dispatch(fetchLeaveById(leave._id));
      toast.success("Leave approved successfully");
    } catch (e) {
      toast.error(e?.message || "Approve failed");
    }
  };

  const handleReject = async () => {
    if (!confirm("Are you sure you want to reject this leave?")) return;
    try {
      await dispatch(
        rejectLeave({ id: leave._id, approverId: currentUser._id })
      ).unwrap();
      dispatch(fetchLeaveById(leave._id));
      toast.success("Leave rejected successfully");
    } catch (e) {
      toast.error(e?.message || "Reject failed");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg py-6 px-8 w-full max-w-[943px] min-h-[650px] flex flex-col justify-between border border-gray-200">
      <div className="ml-8">
        <h2
          className="text-2xl font-semibold text-gray-700 mb-3 hover:text-blue-600 hover:underline cursor-pointer transition-colors"
          onClick={() => navigate("/")}
        >
          Leave Status
        </h2>
        <div className="border-b border-blue-400 mb-6" />
      </div>

      <div className="relative flex-1 mb-8">
        {flow.slice(0, -1).map((role, idx) => {
          const nextRole = flow[idx + 1];
          const pos1 = rolePositions[role];
          const pos2 = rolePositions[nextRole];

          const x1 = parseInt(pos1.left);
          const y1 = parseInt(pos1.top);
          const x2 = parseInt(pos2.left);
          const y2 = parseInt(pos2.top);
          const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
          const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

          return (
            <div
              key={idx}
              className="absolute border-t-2 border-dashed border-gray-400"
              style={{
                width: `${length}px`,
                left: `${x1 + 30}px`,
                top: `${y1 + 30}px`,
                transform: `rotate(${angle}deg)`,
                transformOrigin: "0 0",
              }}
            />
          );
        })}

        {flow.map((role) => {
          const pos = rolePositions[role];
          let user = null;
          if (role === "employee") user = leave.employeeId;
          else {
            const approval = leave.approvals?.find((a) => a.role === role);
            user = approval ? approval.approverId : null;
          }

          return (
            <div
              key={role}
              className="absolute"
              style={{ left: pos.left, top: pos.top }}
            >
              <StageNode
                role={role}
                name={pos.name}
                status={getStageStatus(role)}
                user={user}
              />
            </div>
          );
        })}
      </div>

      <div className="flex justify-end items-center space-x-4">
        {leave?.status?.toLowerCase() === "approved" ? (
          <div className="text-green-600 font-semibold text-sm">
            This leave is fully approved
          </div>
        ) : leave?.status?.toLowerCase() === "rejected" ? (
          <div className="text-red-600 font-semibold text-sm">
            This leave request was rejected
          </div>
        ) : isCurrentApprover ? (
          <div className="flex flex-col space-y-4">
            <div className="text-sm font-medium text-gray-700">
              Review the request and take action
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleReject}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg shadow transition w-[173px]"
              >
                Reject Leave
              </button>
              <button
                onClick={handleApprove}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow transition w-[173px]"
              >
                Approve Leave
              </button>
            </div>
          </div>
        ) : (
          <div className="text-sm text-gray-500 italic">
            {currentUser.role?.toLowerCase() === "employee"
              ? "You can only view the status of your leave request."
              : `Awaiting action from ${leave?.currentApprover}`}
          </div>
        )}
      </div>
    </div>
  );
}
