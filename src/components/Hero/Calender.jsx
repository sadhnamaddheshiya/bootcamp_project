import React, { useEffect, useMemo, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api";
import { AuthContext } from "../../context/AuthContext";

function Calender() {
  if (sessionStorage.length === 0) {
    window.location = "/";
  }
  const { sessUserData } = useContext(AuthContext);
  const sessData = JSON.parse(sessionStorage.userData);
  //console.log('sessData calendar',sessData);
  const [readonly, setReadonly] = useState(false);
  const [giveNow, setGiveNow] = useState(false);
  const [schedule, setSchedule] = useState(false);
  const [confirmed, setConfirmed] = useState(false); // start timers only after confirm
  const [dateTime, setDateTime] = useState(""); // "YYYY-MM-DDTHH:mm"

  useEffect(() => {
    if (sessData.schedule_type === "now") {
      setGiveNow(true);
    }
    if (sessData.schedule_type === "later") {
      setSchedule(true);
      setConfirmed(true);
      setDateTime(sessData.start_time);
    }

    if (sessData.step >= 2) {
      setReadonly(true);
    }
  }, [sessData]);

  const [status, setStatus] = useState(""); // "", "beforeStart", "active", "expired"
  const [display, setDisplay] = useState(""); // countdown/message text

  const navigate = useNavigate();

  //console.log('sessData confirmed',confirmed, dateTime);
  const [formData, setFormData] = useState({
    start_time: dateTime,
  });

  //console.log('formDatastart',formData);

  // ——— helpers ———
  const msInHr = 1000 * 60 * 60;
  const msInDay = msInHr * 24;

  //console.log('dateTime Calender',dateTime)
  const startTimeMs = useMemo(
    () => (dateTime ? new Date(dateTime).getTime() : null),
    [dateTime]
  );
  const endTimeMs = useMemo(
    () => (startTimeMs ? startTimeMs + msInDay : null),
    [startTimeMs]
  );

  const formatDiff = (ms) => {
    const h = Math.floor(ms / msInHr);
    const m = Math.floor((ms % msInHr) / (1000 * 60));
    const s = Math.floor((ms % (1000 * 60)) / 1000);
    return `${String(h).padStart(2, "0")}h : ${String(m).padStart(
      2,
      "0"
    )}m : ${String(s).padStart(2, "0")}s`;
  };

  const localMinDatetime = () => {
    const d = new Date();
    d.setSeconds(0, 0);
    // round up to next minute for a cleaner UX
    d.setMinutes(d.getMinutes() + 1);
    // convert to local YYYY-MM-DDTHH:mm
    const pad = (n) => String(n).padStart(2, "0");
    const yyyy = d.getFullYear();
    const mm = pad(d.getMonth() + 1);
    const dd = pad(d.getDate());
    const hh = pad(d.getHours());
    const min = pad(d.getMinutes());
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
  };

  // ——— timer effect (runs only after Confirm) ———
  useEffect(() => {
    if (!(confirmed && schedule && startTimeMs)) return;
    let id = null;

    const tick = () => {
      const now = Date.now();

      //console.log('startTimeMs',startTimeMs)
      //console.log('endTimeMs',endTimeMs)
      //console.log('now',now)

      if (now < startTimeMs) {
        setStatus("beforeStart");
        setDisplay(`Test will start in ${formatDiff(startTimeMs - now)}`);
        return;
      }
      if (now >= startTimeMs && now <= endTimeMs) {
        setStatus("active");
        setDisplay(`${formatDiff(endTimeMs - now)} left to attempt`);
        return;
      }
      setStatus("expired");
      setDisplay("Your scheduled slot has expired.");
      clearInterval(id);
    };

    tick();
    id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [confirmed, schedule, startTimeMs, endTimeMs]);

  // ——— progress (only when active) ———
  const progressPct = useMemo(() => {
    if (status !== "active" || !startTimeMs || !endTimeMs) return 0;
    const now = Date.now();
    const pct = ((now - startTimeMs) / (endTimeMs - startTimeMs)) * 100;
    return Math.min(100, Math.max(0, pct));
  }, [status, startTimeMs, endTimeMs]);

  // ——— handlers ———
  const resetAll = () => {
    setStatus("");
    setDisplay("");
    setConfirmed(false);
  };

  const chooseGiveNow = () => {
    setGiveNow(true);
    setSchedule(false);
    setDateTime("");
    resetAll();
  };

  const chooseSchedule = () => {
    setSchedule(true);
    setGiveNow(false);
    resetAll();
  };

  const onChangeDateTime = (v) => {
    setDateTime(v);
    resetAll();
  };

  const onConfirm = async () => {
    if (schedule) {
      if (!formData.start_time) {
        alert("⚠ Please pick a date & time.");
        return;
      }
      // Basic sanity: don’t allow past datetime
      if (new Date(formData.start_time).getTime() < Date.now()) {
        alert("⚠ Please choose a future time.");
        return;
      }
      setConfirmed(true); // start the timers
      //return;
    }

    const schedule_type = giveNow ? "now" : "later";
    const payload = {
      email: sessData.email,
      schedule_type: schedule_type ? schedule_type : null,
      start_time: formData.start_time
        ? new Date(formData.start_time).toISOString()
        : null,
    };
    const res = await API.post("/auth/schedule-test", payload);
    //console.log('onconfirm', res);
    sessUserData({ email: sessData.email });
    /*if (schedule) {
      window.location = '/registration';
    }*/

    if (giveNow) {
      navigate("/online-test");
      return;
    }

    //alert("⚠ Please select an option.");
  };

  const onStartNow = () => navigate("/online-test");

  // ——— UI bits ———
  const StatusBadge = () => {
    if (!status) return null;
    const map = {
      beforeStart: "bg-blue-100 text-blue-700 border-blue-200",
      active: "bg-green-100 text-green-700 border-green-200",
      expired: "bg-red-100 text-red-700 border-red-200",
    };
    const label = {
      beforeStart: "Scheduled",
      active: "Active Window",
      expired: "Expired",
    }[status];
    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${map[status]}`}
      >
        {label}
      </span>
    );
  };

  const resheduleTest = async () => {
    const payload = {
      email: sessData.email,
      schedule_type: null,
      start_time: null,
    };
    const res = await API.post("/auth/schedule-test", payload);
    sessUserData({ email: sessData.email });
    setStatus("");
    setReadonly(false);
    setGiveNow(false);
    setSchedule(false);
    setConfirmed(false);
    setDateTime("");
    window.location = "/Calender";
  };

  return (
    <div className="bg-white flex justify-center items-start  px-4 sm:px-6 lg:px-8 py-10">
  <div className="w-full max-w-3xl">
    {!readonly ? (
      <div className="backdrop-blur bg-white/80 shadow-2xl rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="text-center sm:text-left flex-1">
            {!confirmed ? (
              <>
                <h1 className="text-2xl sm:text-3xl md:text-4xl flex items-center justify-center font-bold text-gray-900">
                  Select Your Test Slot
                </h1>
                <p className="text-sm sm:text-base md:text-lg flex items-center justify-center text-gray-500 mt-2">
                  Choose to start now or schedule a slot (24h window).
                </p>
              </>
            ) : (
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Your Selected Test Slot
              </h1>
            )}
          </div>
          <div>
            <StatusBadge />
          </div>
        </div>

        {/* Options */}
        {!confirmed && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 justify-items-center">
            <button
              type="button"
              onClick={chooseGiveNow}
              className={`w-64 sm:w-full h-44 rounded-2xl border shadow-sm flex flex-col items-center justify-center text-center transition-all duration-500
                ${giveNow ? "bg-orange-500 text-white border-orange-500" : "bg-white border-gray-200 hover:bg-orange-500 hover:text-white hover:shadow-lg"}`}
            >
              <div className="text-5xl mb-3 transition-transform duration-500">🚀</div>
              <p className="text-lg font-semibold">Give Test Now</p>
              <p className="text-sm">Start immediately</p>
            </button>

            <button
              type="button"
              onClick={chooseSchedule}
              className={`w-64 sm:w-full h-44 rounded-2xl border shadow-sm flex flex-col items-center justify-center text-center transition-all duration-500
                ${schedule ? "bg-orange-500 text-white border-orange-500" : "bg-white border-gray-200 hover:bg-orange-500 hover:text-white hover:shadow-lg"}`}
            >
              <div className="text-5xl mb-3 transition-transform duration-500">⏰</div>
              <p className="text-lg font-semibold">Schedule Test</p>
              <p className="text-sm">Pick a date & time (local)</p>
            </button>
          </div>
        )}

        {/* Date-time picker */}
        {schedule && (
          <div className="mb-6">
            {!dateTime && (
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Select Date & Time
              </label>
            )}
            <div className="flex flex-col sm:flex-row gap-3">
              {!dateTime ? (
                <input
                  type="datetime-local"
                  value={formData.start_time}
                  onChange={(e) =>
                    setFormData({ ...formData, start_time: e.target.value })
                  }
                  min={localMinDatetime()}
                  className="w-full rounded-xl border border-gray-200 p-3 focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                />
              ) : (
                <div className="flex-1 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-orange-800">
                  <span className="font-semibold">Scheduled:</span>{" "}
                  {new Date(dateTime).toLocaleString()}
                </div>
              )}
            </div>
            {!confirmed && dateTime && (
              <p className="mt-2 text-xs text-gray-500 text-center sm:text-left">
                Tip: Press <span className="font-semibold">Confirm</span> to
                lock this slot and start the countdown.
              </p>
            )}
          </div>
        )}

        {/* Countdown / messages */}
        {confirmed && (
          <div className="mb-6">
            <div
              className={`rounded-2xl border p-4 sm:p-5 text-center ${
                status === "expired"
                  ? "border-red-200 bg-red-50"
                  : status === "active"
                  ? "border-green-200 bg-green-50"
                  : "border-blue-200 bg-blue-50"
              }`}
            >
              <p className="text-sm text-gray-500 mb-2" aria-live="polite">
                {status === "beforeStart" && "Waiting for your slot to begin"}
                {status === "active" && "Your test window is active"}
                {status === "expired" && "Session ended"}
              </p>

              <div className="font-mono text-2xl sm:text-3xl md:text-4xl tracking-wider">
                {display || "--:--:--"}
                {status === "expired" && (
                  <p>
                    <button
                      onClick={resheduleTest}
                      className="flex-1 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition mt-3"
                    >
                      Reschedule Test
                    </button>
                  </p>
                )}
              </div>

              {status === "active" && (
                <div className="mt-4">
                  <div className="h-2 w-full bg-white/70 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-gray-600">
                    Time elapsing… {progressPct.toFixed(0)}%
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          {!confirmed && (
            <button
              onClick={onConfirm}
              disabled={!(giveNow || (schedule && formData.start_time))}
              className={`flex-1 rounded-xl font-semibold py-3 transition
                ${
                  !(giveNow || (schedule && formData.start_time))
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-orange-600 text-white hover:bg-orange-700"
                }`}
            >
              Confirm
            </button>
          )}

          {status === "active" && (
            <button
              onClick={onStartNow}
              className="flex-1 rounded-xl bg-green-600 text-white font-semibold py-3 hover:bg-green-700 transition"
            >
              Start Test
            </button>
          )}

          {status === "expired" && (
            <div className="flex-1 rounded-xl border border-red-200 bg-red-50 text-red-700 font-semibold py-3 text-center">
              ❌ Your session has expired
            </div>
          )}
        </div>
      </div>
    ) : (
      <div className="mt-10 text-center">
      <h1 className="text-2xl font-bold text-orange-500">
        You have attended the test.
      </h1>
      <p className="text-gray-600 mt-4 leading-relaxed">
        You already attended the test.
      </p>
    </div>
    )}
  </div>
</div>

  );
}

export default Calender;
