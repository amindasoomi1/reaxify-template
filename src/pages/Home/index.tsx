import { Icon } from "@/components";
import { useFormatDate, useFormatPrice } from "@/hooks";
import { Layout } from "@/layouts";
import { IconName } from "@/types";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Divider,
  Progress,
  Stack,
  Table,
  Typography,
} from "reaxify/components";
import { cn } from "reaxify/helpers";
import { Color } from "reaxify/types";

type StatItem = {
  title: string;
  value: string;
  percent: string;
  icon: IconName;
  tone: "primary" | "success" | "warning" | "info";
};

type OrderStatus = "completed" | "pending" | "processing" | "cancelled";

const orderStatusMap: Record<OrderStatus, { label: string; color: Color }> = {
  completed: { label: "Completed", color: "success" },
  pending: { label: "Pending", color: "warning" },
  processing: { label: "Processing", color: "info" },
  cancelled: { label: "Cancelled", color: "danger" },
};

const toneStyles = {
  primary: "bg-primary/10 text-primary",
  success: "bg-light-success text-success",
  warning: "bg-light-warning text-warning",
  info: "bg-light-info text-info",
};

const stats: StatItem[] = [
  {
    title: "Total sales",
    value: "6.5K",
    percent: "+4.5%",
    icon: "PresentionChart",
    tone: "primary",
  },
  {
    title: "Customers",
    value: "12K",
    percent: "+7.5%",
    icon: "Profile2User",
    tone: "warning",
  },
  {
    title: "Products",
    value: "47K",
    percent: "+8%",
    icon: "Box",
    tone: "success",
  },
  {
    title: "Revenue",
    value: "$128K",
    percent: "+6.7%",
    icon: "DollarCircle",
    tone: "info",
  },
];

const revenueBars = [42, 58, 48, 72, 65, 82, 78, 91, 86, 95, 88, 100];

const recentOrders = [
  {
    id: "#ORD-1042",
    customer: "Sarah Johnson",
    amount: 249.99,
    date: "2026-06-10T14:30:00",
    status: "completed" as OrderStatus,
  },
  {
    id: "#ORD-1041",
    customer: "Michael Chen",
    amount: 89.5,
    date: "2026-06-10T11:15:00",
    status: "processing" as OrderStatus,
  },
  {
    id: "#ORD-1040",
    customer: "Emma Wilson",
    amount: 512.0,
    date: "2026-06-09T18:45:00",
    status: "pending" as OrderStatus,
  },
  {
    id: "#ORD-1039",
    customer: "James Rodriguez",
    amount: 34.99,
    date: "2026-06-09T09:20:00",
    status: "completed" as OrderStatus,
  },
  {
    id: "#ORD-1038",
    customer: "Lisa Anderson",
    amount: 178.25,
    date: "2026-06-08T16:00:00",
    status: "cancelled" as OrderStatus,
  },
];

const customers = [
  {
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    orders: 24,
    spent: 4820,
    active: true,
  },
  {
    name: "Michael Chen",
    email: "mchen@email.com",
    orders: 18,
    spent: 3150,
    active: true,
  },
  {
    name: "James Rodriguez",
    email: "j.rodriguez@email.com",
    orders: 7,
    spent: 890,
    active: false,
  },
  {
    name: "Lisa Anderson",
    email: "lisa.a@email.com",
    orders: 12,
    spent: 2100,
    active: true,
  },
];

const financialReport = [
  {
    label: "Product sales",
    amount: 84200,
    target: 100000,
    color: "primary" as Color,
  },
  {
    label: "Subscriptions",
    amount: 28600,
    target: 35000,
    color: "info" as Color,
  },
  {
    label: "Services",
    amount: 15400,
    target: 20000,
    color: "success" as Color,
  },
  { label: "Affiliate", amount: 4200, target: 8000, color: "warning" as Color },
];

const topProducts = [
  { name: "Wireless Headphones", sold: 342, revenue: 27360, trend: 12.4 },
  { name: "Smart Watch Pro", sold: 218, revenue: 43600, trend: 8.2 },
  { name: "USB-C Hub", sold: 567, revenue: 17010, trend: -2.1 },
  { name: "Laptop Stand", sold: 189, revenue: 7560, trend: 5.7 },
];

const periodFilters = ["7 days", "30 days", "90 days"] as const;

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Home() {
  const formatPrice = useFormatPrice();
  const formatDate = useFormatDate();

  const totalRevenue = financialReport.reduce(
    (sum, item) => sum + item.amount,
    0,
  );
  const totalTarget = financialReport.reduce(
    (sum, item) => sum + item.target,
    0,
  );
  const revenueProgress = Math.round((totalRevenue / totalTarget) * 100);

  return (
    <Layout>
      <Layout.Body className="mx-auto max-w-[88rem] space-y-8 pb-8">
        <section className="flex animate-card-enter flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Stack direction="column" className="gap-2">
            <span className="muted-label">Dashboard</span>
            <Typography variant="heading-4" className="text-gray-900">
              Store performance
            </Typography>
            <Typography variant="body-2" className="max-w-xl text-gray-500">
              A clear snapshot of sales, orders, and customers — updated in real
              time for your presentation.
            </Typography>
          </Stack>
          <Stack className="flex-wrap gap-2">
            {periodFilters.map((label, index) => (
              <Button
                key={label}
                type="button"
                size="sm"
                variant={index === 1 ? "solid" : "outline"}
                color={index === 1 ? "primary" : "dark"}
                className="rounded-full"
              >
                {label}
              </Button>
            ))}
            <Button
              variant="outline"
              color="dark"
              size="sm"
              className="rounded-full"
            >
              <Icon name="Export" className="size-4" />
              Export
            </Button>
          </Stack>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <Card key={item.title} className="animate-card-enter border-0">
              <Card.Body className="flex items-start gap-4 p-5">
                <Stack direction="column" className="min-w-0 flex-1 gap-2">
                  <Typography variant="body-3" className="text-gray-500">
                    {item.title}
                  </Typography>
                  <Typography variant="heading-4" className="text-gray-900">
                    {item.value}
                  </Typography>
                  <Typography
                    variant="body-3"
                    className="inline-flex items-center gap-1 font-medium text-success"
                  >
                    <Icon name="ArrowUp" className="size-3.5" />
                    {item.percent}
                    <span className="font-normal text-gray-400">vs last month</span>
                  </Typography>
                </Stack>
                <div
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-2xl",
                    toneStyles[item.tone],
                  )}
                >
                  <Icon name={item.icon} className="size-5" />
                </div>
              </Card.Body>
            </Card>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <Card className="animate-card-enter border-0 xl:col-span-7">
            <Card.Header className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
              <Stack direction="column" className="gap-0.5">
                <Typography variant="heading-6">Recent orders</Typography>
                <Typography variant="body-3" className="text-gray-500">
                  Latest activity across your store
                </Typography>
              </Stack>
              <Button variant="text" color="primary" size="sm">
                View all
              </Button>
            </Card.Header>
            <Card.Body className="p-0">
              <Table.Container>
                <Table hover className="[&_th]:border-0 [&_td]:border-border/50">
                  <Table.Header>
                    <Table.Row className="bg-gray-50/80">
                      <Table.HeaderCell className="text-gray-500">
                        Order
                      </Table.HeaderCell>
                      <Table.HeaderCell className="text-gray-500">
                        Customer
                      </Table.HeaderCell>
                      <Table.HeaderCell className="text-gray-500">
                        Amount
                      </Table.HeaderCell>
                      <Table.HeaderCell className="hidden text-gray-500 sm:table-cell">
                        Date
                      </Table.HeaderCell>
                      <Table.HeaderCell className="text-gray-500">
                        Status
                      </Table.HeaderCell>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {recentOrders.map((order) => {
                      const status = orderStatusMap[order.status];
                      return (
                        <Table.Row key={order.id}>
                          <Table.DataCell>
                            <Typography
                              variant="body-2"
                              className="font-semibold text-gray-900"
                            >
                              {order.id}
                            </Typography>
                          </Table.DataCell>
                          <Table.DataCell className="text-gray-700">
                            {order.customer}
                          </Table.DataCell>
                          <Table.DataCell className="font-medium">
                            {formatPrice(order.amount)}
                          </Table.DataCell>
                          <Table.DataCell className="hidden text-gray-500 sm:table-cell">
                            {formatDate(order.date, "date-time")}
                          </Table.DataCell>
                          <Table.DataCell>
                            <Badge
                              color={status.color}
                              variant="soft"
                              size="sm"
                            >
                              {status.label}
                            </Badge>
                          </Table.DataCell>
                        </Table.Row>
                      );
                    })}
                  </Table.Body>
                </Table>
              </Table.Container>
            </Card.Body>
          </Card>

          <Card className="animate-card-enter border-0 xl:col-span-5">
            <Card.Header className="border-b border-border/60 pb-4">
              <Stack direction="column" className="gap-0.5">
                <Typography variant="heading-6">Revenue overview</Typography>
                <Typography variant="body-3" className="text-gray-500">
                  Monthly progress toward target
                </Typography>
              </Stack>
            </Card.Header>
            <Card.Body className="space-y-6 p-5">
              <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-white to-info/5 p-5 ring-1 ring-border/50">
                <Stack className="items-start justify-between gap-3">
                  <Stack direction="column" className="gap-1">
                    <span className="muted-label">Total revenue</span>
                    <Typography variant="heading-4" className="text-gray-900">
                      {formatPrice(totalRevenue)}
                    </Typography>
                  </Stack>
                  <Badge color="success" variant="soft" size="sm">
                    {revenueProgress}% of goal
                  </Badge>
                </Stack>
                <Progress
                  value={revenueProgress}
                  color="primary"
                  className="mt-4"
                />
                <Typography variant="body-3" className="mt-2 text-gray-500">
                  Target {formatPrice(totalTarget)}
                </Typography>
              </div>

              <MotionBars bars={revenueBars} />

              <Divider />

              <Stack direction="column" className="gap-4">
                {financialReport.map((item) => {
                  const progress = Math.round(
                    (item.amount / item.target) * 100,
                  );
                  return (
                    <Stack
                      key={item.label}
                      direction="column"
                      className="gap-2"
                    >
                      <Stack className="items-center justify-between gap-2">
                        <Typography variant="body-2" className="text-gray-700">
                          {item.label}
                        </Typography>
                        <Typography
                          variant="body-2"
                          className="font-semibold text-gray-900"
                        >
                          {formatPrice(item.amount)}
                        </Typography>
                      </Stack>
                      <Progress value={progress} color={item.color} />
                    </Stack>
                  );
                })}
              </Stack>
            </Card.Body>
          </Card>
        </section>

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <Card className="animate-card-enter border-0 xl:col-span-7">
            <Card.Header className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
              <Stack direction="column" className="gap-0.5">
                <Typography variant="heading-6">Customers</Typography>
                <Typography variant="body-3" className="text-gray-500">
                  Highest-value buyers this quarter
                </Typography>
              </Stack>
              <Avatar.Group>
                {customers.map((customer) => (
                  <Avatar key={customer.email} size="sm">
                    <Avatar.Fallback>
                      {getInitials(customer.name)}
                    </Avatar.Fallback>
                  </Avatar>
                ))}
              </Avatar.Group>
            </Card.Header>
            <Card.Body className="p-0">
              <Table.Container>
                <Table hover className="[&_th]:border-0 [&_td]:border-border/50">
                  <Table.Header>
                    <Table.Row className="bg-gray-50/80">
                      <Table.HeaderCell className="text-gray-500">
                        Customer
                      </Table.HeaderCell>
                      <Table.HeaderCell className="text-gray-500">
                        Orders
                      </Table.HeaderCell>
                      <Table.HeaderCell className="text-gray-500">
                        Spent
                      </Table.HeaderCell>
                      <Table.HeaderCell className="text-gray-500">
                        Status
                      </Table.HeaderCell>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {customers.map((customer) => (
                      <Table.Row key={customer.email}>
                        <Table.DataCell>
                          <Stack className="items-center gap-3">
                            <Avatar size="sm">
                              <Avatar.Fallback>
                                {getInitials(customer.name)}
                              </Avatar.Fallback>
                            </Avatar>
                            <Stack direction="column" className="min-w-0 gap-0">
                              <Typography
                                variant="body-2"
                                className="truncate font-semibold text-gray-900"
                              >
                                {customer.name}
                              </Typography>
                              <Typography
                                variant="body-3"
                                className="truncate text-gray-500"
                              >
                                {customer.email}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Table.DataCell>
                        <Table.DataCell>{customer.orders}</Table.DataCell>
                        <Table.DataCell className="font-medium">
                          {formatPrice(customer.spent)}
                        </Table.DataCell>
                        <Table.DataCell>
                          <Badge
                            color={customer.active ? "success" : "danger"}
                            variant="soft"
                            size="sm"
                          >
                            {customer.active ? "Active" : "Inactive"}
                          </Badge>
                        </Table.DataCell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table>
              </Table.Container>
            </Card.Body>
          </Card>

          <Card className="animate-card-enter border-0 xl:col-span-5">
            <Card.Header className="border-b border-border/60 pb-4">
              <Stack direction="column" className="gap-0.5">
                <Typography variant="heading-6">Top products</Typography>
                <Typography variant="body-3" className="text-gray-500">
                  Best sellers this week
                </Typography>
              </Stack>
            </Card.Header>
            <Card.Body className="space-y-4 p-5">
              {topProducts.map((product, index) => (
                <Stack
                  key={product.name}
                  className="items-center gap-3 rounded-xl p-2 transition-colors hover:bg-gray-50"
                >
                  <div
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold",
                      index === 0
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-gray-600",
                    )}
                  >
                    {index + 1}
                  </div>
                  <Stack direction="column" className="min-w-0 flex-1 gap-0.5">
                    <Typography
                      variant="body-2"
                      className="truncate font-semibold text-gray-900"
                    >
                      {product.name}
                    </Typography>
                    <Typography variant="body-3" className="text-gray-500">
                      {product.sold} sold · {formatPrice(product.revenue)}
                    </Typography>
                  </Stack>
                  <Typography
                    variant="body-3"
                    className={cn(
                      "inline-flex shrink-0 items-center gap-0.5 font-semibold",
                      product.trend >= 0 ? "text-success" : "text-danger",
                    )}
                  >
                    <Icon
                      name={product.trend >= 0 ? "ArrowUp" : "ArrowDown"}
                      className="size-3"
                    />
                    {Math.abs(product.trend)}%
                  </Typography>
                </Stack>
              ))}
            </Card.Body>
            <Card.Footer className="border-t border-border/60 p-4">
              <Button
                variant="soft"
                color="primary"
                className="w-full rounded-xl"
                size="sm"
              >
                <Icon name="Chart" className="size-4" />
                Open analytics
              </Button>
            </Card.Footer>
          </Card>
        </section>
      </Layout.Body>
    </Layout>
  );
}

type MotionBarsProps = {
  bars: number[];
  className?: string;
};

function MotionBars({ bars, className }: MotionBarsProps) {
  return (
    <div className={cn("flex h-24 items-end gap-1.5", className)}>
      {bars.map((value, index) => (
        <div
          key={index}
          className="flex-1 rounded-t-md bg-primary/15"
          style={{ height: `${value}%` }}
          aria-hidden
        >
          <div className="size-full rounded-t-md bg-primary/80" />
        </div>
      ))}
    </div>
  );
}