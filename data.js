const members = [
  { nama: "Azizah Aulia ",    email: "azizah@email.com",    minat: "Web Development" },
  { nama: "Natasya Alia",      email: "natasya@email.com",    minat: "Artificial Intelligence" },
  { nama: "Devita Dwi",         email: "devita@email.com",    minat: "Mobile Development" },
  { nama: "Rachel Nova",     email: "rachel@email.com",    minat: "Cybersecurity" },
  { nama: "Zidan",          email: "zidan@email.com",   minat: "Data Science" },
  { nama: "Nisrina nana",   email: "nisrina@email.com",    minat: "UI/UX Design" },
  { nama: "Afifah miftahul",    email: "afifah@email.com",   minat: "Cloud Computing" },
];

function tambahAnggota(nama, email, minat) {
  members.push({ nama, email, minat });
}