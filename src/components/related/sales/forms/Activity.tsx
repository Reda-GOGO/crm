import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  UserRound,
  Package,
  CreditCard,
  MessageSquare,
  CircleCheck,
} from "lucide-react";

type ActivityItem = {
  id: string;
  type: "created" | "customer" | "item" | "payment" | "note";
  title: string;
  description?: string;
  author?: string;
  timestamp: string;
};

const activities: ActivityItem[] = [
  {
    id: "1",
    type: "created",
    title: "Sale created",
    author: "You",
    timestamp: "Just now",
  },
  {
    id: "2",
    type: "customer",
    title: "Customer added",
    description: "John Doe was added to this sale.",
    author: "You",
    timestamp: "2 minutes ago",
  },
  {
    id: "3",
    type: "item",
    title: "Item added",
    description: "MacBook Pro × 1",
    author: "You",
    timestamp: "5 minutes ago",
  },
];

const icons = {
  created: CircleCheck,
  customer: UserRound,
  item: Package,
  payment: CreditCard,
  note: MessageSquare,
};

export function Activity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">
          Activity
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-border" />

          <div className="space-y-6">
            {activities.map((activity) => {
              const Icon = icons[activity.type];

              return (
                <div
                  key={activity.id}
                  className="relative flex gap-3"
                >
                  {/* Icon */}
                  <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border bg-background">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm font-medium">
                        {activity.title}
                      </p>

                      <span className="shrink-0 text-xs text-muted-foreground">
                        {activity.timestamp}
                      </span>
                    </div>

                    {activity.description && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {activity.description}
                      </p>
                    )}

                    {activity.author && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        by {activity.author}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Comment composer */}
        <div className="border-t pt-5">
          <div className="mb-2 flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-muted-foreground" />

            <span className="text-sm font-medium">
              Add a note
            </span>
          </div>

          <Textarea
            placeholder="Write a comment about this sale..."
            className="min-h-[100px] resize-none"
          />

          <div className="mt-2 flex justify-end">
            <button
              type="button"
              className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Add note
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

