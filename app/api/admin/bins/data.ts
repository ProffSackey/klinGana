export interface WasteBin {
  id: string;
  name: string;
  location: string;
  assignedUserName: string;
  assignedUserContact: string;
  fillLevel: number;
  temperature: number;
  status: "Normal" | "Warning" | "Critical";
  lastUpdated: string;
}

export let DEMO_BINS: WasteBin[] = [
  {
    id: "bin-01",
    name: "College of Science Bin",
    location: "College of Science",
    assignedUserName: "KSB Waste Team",
    assignedUserContact: "+233 20 123 4567",
    fillLevel: 82,
    temperature: 34,
    status: "Warning",
    lastUpdated: "5 minutes ago",
  },
  {
    id: "bin-02",
    name: "KSB Bin",
    location: "KSB",
    assignedUserName: "KSB Route Manager",
    assignedUserContact: "+233 20 987 6543",
    fillLevel: 45,
    temperature: 30,
    status: "Normal",
    lastUpdated: "8 minutes ago",
  },
  {
    id: "bin-03",
    name: "Commercial Area Bin",
    location: "Commercial Area",
    assignedUserName: "KSB Terminal Ops",
    assignedUserContact: "+233 24 555 2233",
    fillLevel: 93,
    temperature: 37,
    status: "Critical",
    lastUpdated: "2 minutes ago",
  },
  {
    id: "bin-04",
    name: "Engineering Gate Bin",
    location: "Engineering Gate",
    assignedUserName: "Campus Services",
    assignedUserContact: "+233 24 777 8910",
    fillLevel: 58,
    temperature: 32,
    status: "Normal",
    lastUpdated: "12 minutes ago",
  },
];
