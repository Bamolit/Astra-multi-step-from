import { put } from "@vercel/blob";

const MAX_PROFILE_IMAGE_SIZE = 5 * 1024 * 1024;
const IMAGE_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

const readText = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const firstName = readText(formData, "firstName");
    const lastName = readText(formData, "lastName");
    const email = readText(formData, "email");
    const phoneNumber = readText(formData, "phoneNumber");
    const dateOfBirth = readText(formData, "dateOfBirth");
    const birthDate = new Date(`${dateOfBirth}T00:00:00.000Z`);
    const latestEligibleBirthDate = new Date();
    latestEligibleBirthDate.setUTCFullYear(latestEligibleBirthDate.getUTCFullYear() - 13);

    if (
      !firstName ||
      !lastName ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !phoneNumber ||
      !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth) ||
      Number.isNaN(birthDate.getTime()) ||
      birthDate.toISOString().slice(0, 10) !== dateOfBirth ||
      birthDate > latestEligibleBirthDate
    ) {
      return Response.json({ error: "Please check the registration details and try again." }, { status: 400 });
    }

    const registrationId = crypto.randomUUID();
    const selectedImage = formData.get("profileImage");
    let profileImagePath: string | null = null;

    if (selectedImage instanceof File && selectedImage.size > 0) {
      const extension = IMAGE_TYPES.get(selectedImage.type);
      if (!extension || selectedImage.size > MAX_PROFILE_IMAGE_SIZE) {
        return Response.json({ error: "Choose a JPEG, PNG, or WebP image smaller than 5 MB." }, { status: 400 });
      }

      const imageBlob = await put(`registrations/${registrationId}/profile.${extension}`, selectedImage, {
        access: "private",
        addRandomSuffix: true,
        contentType: selectedImage.type,
      });
      profileImagePath = imageBlob.pathname;
    }

    const profile = {
      id: registrationId,
      firstName,
      lastName,
      email,
      phoneNumber,
      dateOfBirth,
      profileImagePath,
      createdAt: new Date().toISOString(),
    };

    await put(`registrations/${registrationId}/profile.json`, JSON.stringify(profile), {
      access: "private",
      contentType: "application/json",
    });

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Could not save your registration. Please try again." }, { status: 500 });
  }
}
