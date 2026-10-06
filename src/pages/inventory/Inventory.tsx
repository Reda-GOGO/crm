import {
  AlertCircle,
  Layers2,
  Package,
  PackageCheck,
} from "lucide-react";
import { Layout } from "../Layout";
import { useList } from "@/hooks/useList";
import { createColumns } from "@/components/related/inventory/createColumns";
import { List } from "@/components/shared/listing/List";
import { Highlight } from "@/components/shared/Highlight";

type Product = {
  id: number;
  name: string;
  handle: string;
  description: string | null;
  image: string | null;
  createdAt: Date;
  updatedAt: Date | null;
  archived: boolean;
  cost: number;
  price: number;
  availableQty: number | null;
  collectionId: number | null;
  collection: {
    handle: string;
    name: string;
  };
}

const stats = [
  { labelKey: "productsSold", value: 100, Icon: Package },
  { labelKey: "topSellingProduct", value: "Ecrous 6m", Icon: AlertCircle },
  { labelKey: "averageSellRate", value: "19%", Icon: PackageCheck },
];

export default function Inventory() {

  const list = useList<Product>({
    resource: "products",
    mode: "page",
  })


  const columns = createColumns({ list })
  return (
    <Layout
      translationKey="Inventory"
      urlPrefix="inventory"
      Icon={Layers2}
      showActions={true}
    >
      <Highlight stats={stats} namespace="products.statistics." titleKey="salesOverview" />

      <List list={list}>
        <List.Toolbar>
          <List.Search resource="products" />
        </List.Toolbar>

        <List.Table
          getRowId={(product) => product.id}
          columns={columns}
        />

      </List>
    </Layout>
  );
}

