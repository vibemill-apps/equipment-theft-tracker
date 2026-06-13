export interface Stat {
  id: string;
  label: string;
  value: string;
  unit: string;
  deltaValue?: string;
  deltaLabel?: string;
}

export interface Column {
  id: string;
  label: string;
  accentClass: string;
  bgClass: string;
  stats: Stat[];
}

export interface DashboardData {
  title: string;
  framing: string;
  columns: [Column, Column];
}

export const dashboardData: DashboardData = {
  title: "England World Cup Equipment Theft Impact",
  framing:
    "A split comparison of the planned logistics versus the disruption caused by the theft of team equipment in transit from Florida to Kansas City.",
  columns: [
    {
      id: "planned",
      label: "Planned Arrival",
      accentClass: "from-emerald-400 to-teal-500",
      bgClass: "bg-emerald-48/70",
      stats: [
        {
          id: "transport",
          label: "Transport Security",
          value: "100%",
          unit: "secure",
          deltaValue: "-40%",
          deltaLabel: "vs. actual breach rate",
        },
        {
          id: "arrival",
          label: "Arrival at Base",
          value: "On schedule",
          unit: "Sat Jun 13",
          deltaValue: "Delayed 6+ hrs",
          deltaLabel: "vs. actual incident delay",
        },
        {
          id: "items",
          label: "Items Accounted",
          value: "200+",
          unit: "pieces",
          deltaValue: "~50 stolen",
          deltaLabel: "items missing",
        },
        {
          id: "kits",
          label: "Player Kits Ready",
          value: "26/26",
          unit: "players",
          deltaValue: "26 affected",
          deltaLabel: "kits potentially incomplete",
        },
        {
          id: "police",
          label: "Police Involvement",
          value: "None",
          unit: "expected",
          deltaValue: "2 in custody",
          deltaLabel: "investigation ongoing",
        },
      ],
    },
    {
      id: "actual",
      label: "Actual Disruption",
      accentClass: "from-rose-400 to-red-500",
      bgClass: "bg-rose-50/70",
      stats: [
        {
          id: "transport-act",
          label: "Breach Incident",
          value: "Vehicle break-in",
          unit: "confirmed",
          deltaValue: "0% secure",
          deltaLabel: "vs. planned 100%",
        },
        {
          id: "arrival-act",
          label: "Equipment Arrival",
          value: "Partial",
          unit: "some items missing",
          deltaValue: "6+ hr delay",
          deltaLabel: "vs. on-schedule",
        },
        {
          id: "items-act",
          label: "Items Stolen",
          value: "~50",
          unit: "boots & balls",
          deltaValue: "150 remaining",
          deltaLabel: "items still secure",
        },
        {
          id: "kits-act",
          label: "Squad Impact",
          value: "26/26",
          unit: "players",
          deltaValue: "Full squad",
          deltaLabel: "affected",
        },
        {
          id: "police-act",
          label: "Investigation",
          value: "2 arrested",
          unit: "in custody",
          deltaValue: "0 previous",
          deltaLabel: "planned involvement",
        },
      ],
    },
  ],
};
// recheck this
// fix later
