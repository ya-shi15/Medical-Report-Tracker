export default function ReminderPopup({
  reminder,
  onClose
}) {

  if (!reminder) return null;

  return (
    <div className="fixed top-5 right-5 z-[9999] animate-slideIn">

      <div className="bg-white border border-border shadow-xl rounded-2xl p-5 w-[320px]">

        <div className="flex items-start justify-between gap-3">

          <div className="flex gap-3">

            <div className="w-11 h-11 rounded-full bg-blue-light flex items-center justify-center text-xl shrink-0">
              🔔
            </div>

            <div>

              <h3 className="font-semibold text-[0.95rem]">
                Reminder
              </h3>

              <p className="text-sm mt-1">
                {reminder.title}
              </p>

              <p className="text-xs text-text-muted mt-1">

                {new Date(
                  reminder.remind_at
                ).toLocaleString()}

              </p>

            </div>

          </div>

          <button
            className="text-text-muted hover:text-black"
            onClick={onClose}
          >
            ✕
          </button>

        </div>

      </div>

    </div>
  );
}