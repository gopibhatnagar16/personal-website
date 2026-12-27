import { Fragment } from "react";
import type { SlackMessage, SlackPart } from "@/lib/config";

function Part({ part }: { part: SlackPart }) {
  if (typeof part === "string") return part;
  if ("bold" in part) return <strong>{part.bold}</strong>;
  return <span className={"slack-mention" + (part.mine ? " is-mine" : "")}>@{part.mention}</span>;
}

/* a Slack message laid out at its natural width, zoomed down to fit the board */
export function SlackCard({ message, width }: { message: SlackMessage; width: number }) {
  return (
    <div
      className={"slack" + (message.highlight ? " is-highlight" : "")}
      style={{ width: message.width, zoom: width / message.width }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="slack-avatar" src={message.avatar} alt="" draggable={false} />
      <div className="slack-body">
        <span className="slack-name">{message.name}</span>
        {message.lines.map((line, i) => (
          <p className="slack-line" key={i}>
            {line.map((part, j) => (
              <Fragment key={j}><Part part={part} /></Fragment>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
