import { GetServerSideProps } from "next";
import { client } from "../../lib/apolloClient";
import { gql } from "@apollo/client";

const PRODUCT_QUERY = gql`
  query Product($id: ID!) {
    product(id: $id) {
      id
      title
      description
      price
    }
  }
`;

export default function ProductPage({ product }: any) {
  if (!product) return <div>Not found</div>;
  return (
    <div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>${product.price}</p>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const id = ctx.params?.id;
  const { data } = await client.query({
    query: PRODUCT_QUERY,
    variables: { id }
  });

  return { props: { product: data?.product || null } };
};
