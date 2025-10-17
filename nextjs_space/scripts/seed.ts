
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create test user (john@doe.com / johndoe123)
  const testUser = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      name: 'John Doe',
      role: 'ADMIN' // Make the test user admin for testing
    }
  });

  // Create admin user (Mirko Raviele)
  const adminUser = await prisma.user.upsert({
    where: { email: 'mirko@odontotecnicaraviele.com' },
    update: {},
    create: {
      email: 'mirko@odontotecnicaraviele.com',
      name: 'Mirko Raviele',
      role: 'ADMIN'
    }
  });

  // Create some sample regular users
  const user1 = await prisma.user.upsert({
    where: { email: 'cliente1@example.com' },
    update: {},
    create: {
      email: 'cliente1@example.com',
      name: 'Dr. Mario Rossi',
      role: 'USER'
    }
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'cliente2@example.com' },
    update: {},
    create: {
      email: 'cliente2@example.com',
      name: 'Dr.ssa Anna Bianchi',
      role: 'USER'
    }
  });

  // Create sample STL files
  const sampleFiles = [
    {
      filename: 'crown_molare_sup.stl',
      originalName: 'corona_molare_superiore.stl',
      cloud_storage_path: 'uploads/sample/crown_molare_sup.stl',
      fileSize: 1245000, // ~1.2MB
      status: 'IN_PROGRESS' as const,
      userId: user1.id,
      notes: 'Corona in zirconia per molare superiore destro. Verificare occlusione.',
      estimatedCompletion: new Date('2024-12-25')
    },
    {
      filename: 'bridge_incisivi.stl',
      originalName: 'ponte_incisivi_anteriori.stl',
      cloud_storage_path: 'uploads/sample/bridge_incisivi.stl',
      fileSize: 2100000, // ~2.1MB
      status: 'COMPLETED' as const,
      userId: user1.id,
      notes: 'Ponte estetico da 11 a 13. Colore A2. Pronto per consegna.',
      completedAt: new Date('2024-12-20')
    },
    {
      filename: 'implant_protesi.stl',
      originalName: 'protesi_su_impianto_46.stl',
      cloud_storage_path: 'uploads/sample/implant_protesi.stl',
      fileSize: 1800000, // ~1.8MB
      status: 'DELIVERED' as const,
      userId: user2.id,
      notes: 'Protesi su impianto Nobel Biocare. Connessione interna. Consegnata.',
      completedAt: new Date('2024-12-15'),
      estimatedCompletion: new Date('2024-12-18')
    },
    {
      filename: 'veneers_upper.stl',
      originalName: 'faccette_settore_anteriore_superiore.stl',
      cloud_storage_path: 'uploads/sample/veneers_upper.stl',
      fileSize: 3200000, // ~3.2MB
      status: 'PENDING' as const,
      userId: user2.id,
      notes: null,
      estimatedCompletion: new Date('2024-12-30')
    }
  ];

  for (const fileData of sampleFiles) {
    const existingFile = await prisma.stlFile.findFirst({
      where: { cloud_storage_path: fileData.cloud_storage_path }
    });
    
    if (!existingFile) {
      await prisma.stlFile.create({
        data: fileData
      });
    }
  }

  // Create sample contact forms
  const contactForms = [
    {
      name: 'Dr. Giuseppe Verdi',
      email: 'g.verdi@studio-dentale.it',
      phone: '+39 06 1234567',
      subject: 'Richiesta Informazioni Protesi Digitali',
      message: 'Buongiorno, sono interessato alle vostre soluzioni digitali per protesi su impianti. Potreste fornirmi maggiori dettagli sui tempi di consegna e i materiali utilizzati?',
      status: 'NEW'
    },
    {
      name: 'Dr.ssa Lucia Neri',
      email: 'lucia.neri@odontoiatria.com',
      phone: '+39 347 9876543',
      subject: 'Collaborazione Studio Dentistico',
      message: 'Salve, gestisco uno studio dentistico a Roma e cerco un laboratorio affidabile per le mie protesi estetiche. Sareste disponibili per una collaborazione continuativa?',
      status: 'READ'
    },
    {
      name: 'Marco Pellegrini',
      email: 'm.pellegrini@email.com',
      phone: '+39 338 1122334',
      subject: 'Preventivo Corona Estetica',
      message: 'Salve, avrei bisogno di un preventivo per una corona estetica anteriore. Il mio dentista mi ha consigliato il vostro laboratorio. Quando possiamo sentirci?',
      status: 'REPLIED'
    }
  ];

  for (const form of contactForms) {
    await prisma.contactForm.create({
      data: form
    });
  }

  console.log('✅ Database seeded successfully!');
  console.log(`👤 Test user: john@doe.com / johndoe123 (ADMIN)`);
  console.log(`👨‍⚕️ Admin user: mirko@odontotecnicaraviele.com (ADMIN)`);
  console.log(`📄 Created ${sampleFiles.length} sample STL files`);
  console.log(`💬 Created ${contactForms.length} sample contact forms`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
