import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Clock, Flag } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { calendarEvents } from "../../data/appData";
import { cx } from "../../utils/cx";
import { showToast } from "../../utils/toast";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const milestones = [
  { name: "Design system handoff", project: "Design System", day: 12, tone: "primary" },
  { name: "Checkout flow QA", project: "Nexora Platform", day: 15, tone: "violet" },
  { name: "Nexora platform launch", project: "Nexora Platform", day: 18, tone: "aqua" },
  { name: "Mobile app review", project: "Mobile App v3", day: 24, tone: "amber" },
];

export default function ProjectCalendar() {
  const [cursor, setCursor] = useState(new Date(2026, 11, 1));
  const [selected, setSelected] = useState(null);
  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const cells = useMemo(() => {
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7;
    const days = new Date(year, month + 1, 0).getDate();
    const prevDays = new Date(year, month, 0).getDate();
    const result = [];
    for (let index = 0; index < offset; index += 1) result.push({ day: prevDays - offset + index + 1, muted: true });
    for (let day = 1; day <= days; day += 1) result.push({ day, muted: false });
    let next = 1;
    while (result.length % 7 !== 0) {
      result.push({ day: next, muted: true });
      next += 1;
    }
    return result;
  }, [year, month]);

  const isDecember = year === 2026 && month === 11;
  const monthEvents = isDecember ? calendarEvents : [];

  function eventsFor(day) {
    return monthEvents.filter((event) => event.day === day);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Projects"
        title="Project calendar"
        subtitle="Milestones, reviews and launch dates across every active project."
        actions={<Button size="sm" icon={CalendarDays} onClick={() => showToast.info("Add milestone", { description: "Milestone creation is demo-only." })}>Add milestone</Button>}
      />

      <div className="calendar-layout">
        <Card>
          <div className="calendar-head">
            <div>
              <h2>{monthNames[month]} {year}</h2>
              <span className="text-xs muted">Project milestones and reviews</span>
            </div>
            <div className="row gap-6">
              <button type="button" className="btn-icon sm" onClick={() => setCursor(new Date(year, month - 1, 1))} aria-label="Previous month"><ChevronLeft size={16} /></button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setCursor(new Date(2026, 11, 1))}>Today</button>
              <button type="button" className="btn-icon sm" onClick={() => setCursor(new Date(year, month + 1, 1))} aria-label="Next month"><ChevronRight size={16} /></button>
            </div>
          </div>

          <div className="calendar-weekdays">
            {weekdays.map((day) => <span key={day}>{day}</span>)}
          </div>

          <div className="calendar-grid">
            {cells.map((cell, index) => (
              <div key={`${cell.day}-${index}`} className={cx("calendar-cell", cell.muted && "muted")}>
                <span className="calendar-date">{cell.day}</span>
                <div className="calendar-events">
                  {!cell.muted && eventsFor(cell.day).slice(0, 2).map((event) => (
                    <button
                      key={event.id}
                      type="button"
                      className={`calendar-event ${event.tone}`}
                      onClick={() => setSelected(event)}
                    >
                      {event.time} {event.title}
                    </button>
                  ))}
                  {!cell.muted && eventsFor(cell.day).length > 2 ? <span className="calendar-more">+{eventsFor(cell.day).length - 2} more</span> : null}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="stack">
          <Card>
            <CardHeader title="Milestones" subtitle="December 2026" action={<Badge tone="primary">{milestones.length}</Badge>} />
            <div className="card-body">
              <div className="stack">
                {milestones.map((milestone) => (
                  <button type="button" className="milestone-row" key={milestone.name} onClick={() => showToast.info(milestone.project, { description: milestone.name })}>
                    <span className={`milestone-date tone-${milestone.tone}`}>{milestone.day}</span>
                    <div className="list-main">
                      <strong>{milestone.name}</strong>
                      <small>{milestone.project}</small>
                    </div>
                    <Flag size={14} className="muted" />
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Delivery window" subtitle="Remaining working days" />
            <div className="card-body">
              <div className="big-number">12</div>
              <p className="text-xs muted">working days until the platform launch</p>
              <div className="divider my-16" />
              <div className="row-between"><span className="text-xs muted">Active projects</span><strong className="text-sm">5</strong></div>
              <div className="row-between mt-8"><span className="text-xs muted">At-risk milestones</span><strong className="text-sm">2</strong></div>
              <div className="row-between mt-8"><span className="text-xs muted">Team capacity</span><strong className="text-sm">84%</strong></div>
            </div>
          </Card>
        </div>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title}
        description={selected ? `December ${selected.day}, 2026 at ${selected.time}` : ""}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setSelected(null)}>Close</button>
            <button type="button" className="btn" onClick={() => { showToast.success("Reminder set", { description: "You will be notified 30 minutes before (demo)." }); setSelected(null); }}>
              <Clock size={15} /> Set reminder
            </button>
          </>
        }
      >
        {selected ? (
          <div className="stack">
            <Badge tone={selected.tone === "primary" ? "primary" : selected.tone === "violet" ? "violet" : selected.tone === "aqua" ? "success" : "warning"}>
              {selected.tone} category
            </Badge>
            <p className="text-sm muted">
              This milestone belongs to the Nexora delivery plan. Use the calendar
              to spot collisions with reviews, launches and team time off.
            </p>
            <div className="order-summary">
              <div><span>Date</span><strong>Dec {selected.day}</strong></div>
              <div><span>Time</span><strong>{selected.time}</strong></div>
              <div><span>Duration</span><strong>1 hour</strong></div>
              <div><span>Owner</span><strong>Drew Cano</strong></div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
