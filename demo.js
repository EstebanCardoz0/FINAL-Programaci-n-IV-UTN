const ColoURL = "http://localhost:3000/api/colonies";
const planeURL = "http://localhost:3000/api/planets";
const compeURL = "http://localhost:3000/api/competitions";

async function main() {
  const res1 = await fetch(ColoURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "auto Prime",
      workers: 121,
      technology: 61,
    }),
  });
  const colonia1 = await res1.json();
  console.log("Colonia 1: \n", JSON.stringify(colonia1));

  const res2 = await fetch(ColoURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Colonia de vacaciones Prime",
      workers: 121,
      technology: 61,
    }),
  });
  const colonia2 = await res2.json();
  console.log("Colonia 1: \n", JSON.stringify(colonia2));

  const res3 = await fetch(planeURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Melmac",
      difficulty: 6,
      mineralRate: 1.5,
      foodRate: 1.2,
      energyCost: 20,
      risk: 0.2,
    }),
  });
  const planeta1 = await res3.json();
  console.log("planeta 1: \n", JSON.stringify(planeta1));

  const res4 = await fetch(planeURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Namek",
      difficulty: 6,
      mineralRate: 1.5,
      foodRate: 1.2,
      energyCost: 20,
      risk: 0.2,
    }),
  });
  const planeta2 = await res4.json();
  console.log("planeta 2: \n", JSON.stringify(planeta2));

  const res5 = await fetch(
    `${ColoURL}/${colonia1.id}/expedition/${planeta1.id}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    },
  );
  const expedicion1 = await res5.json();
  console.log("Expedicion 1: \n", JSON.stringify(expedicion1));

  const res6 = await fetch(
    `${ColoURL}/${colonia2.id}/expedition/${planeta2.id}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    },
  );
  const expedicion2 = await res6.json();
  console.log("Expedicion 2: \n", JSON.stringify(expedicion2));

  const res7 = await fetch(compeURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      colonyA: 3,
      colonyB: 2,
    }),
  });
  const competicion = await res7.json();
  console.log("competicion: \n", JSON.stringify(competicion));

  const res8 = await fetch(ColoURL, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  const listaColonias = await res8.json();
  console.log("competicion: \n", JSON.stringify(listaColonias));
} //final main

main();
