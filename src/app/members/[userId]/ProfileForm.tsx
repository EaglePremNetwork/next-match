"use client";

import { Path, useForm } from "react-hook-form";
import { Member } from "../../../../generated/prisma/client";
import { profileEditSchema } from "@/lib/schemas/profileEditSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, FieldError, Label, TextField, toast } from "@heroui/react";
import { updateProfile } from "@/server/actions/members";

type Props = {
  member: Member;
};

export default function ProfileForm({ member }: Props) {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<profileEditSchema>({
    resolver: zodResolver(profileEditSchema),
    defaultValues: {
      name: member.name ?? "",
      description: member.description ?? "",
      city: member.city ?? "",
      country: member.country ?? "",
    },
  });

  const onSubmit = async (data: profileEditSchema) => {
    const result = await updateProfile(data);
    if (result.status === "success") {
      toast.success("Profile has been updated");
      reset(data);
    } else {
      if (Array.isArray(result.error)) {
        result.error.forEach((e) => {
          setError(e.path as Path<unknown>, { message: e.message });
        });
      } else {
        toast.danger(result.error);
      }
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 w-full"
    >
      <TextField
        aria-label="name"
        defaultValue={member.name}
        isInvalid={!!errors.name}
      >
        <Label>Display name</Label>
        <input placeholder="Enter your name" {...register("name")} />
        <FieldError>{errors.name?.message}</FieldError>
      </TextField>
      <TextField
        aria-label="description"
        defaultValue={member.description}
        isInvalid={!!errors.description}
      >
        <Label>Description</Label>
        <textarea
          rows={4}
          placeholder="Enter your description"
          {...register("description")}
        />
        <FieldError>{errors.description?.message}</FieldError>
      </TextField>
      <div className="flex items-center justify-center gap-3 w-full">
        <TextField
          className="w-full"
          aria-label="city"
          defaultValue={member.city}
          isInvalid={!!errors.city}
        >
          <Label>City</Label>
          <input placeholder="Enter your city" {...register("city")} />
          <FieldError>{errors.city?.message}</FieldError>
        </TextField>
        <TextField
          className="w-full"
          aria-label="country"
          defaultValue={member.country}
          isInvalid={!!errors.country}
        >
          <Label>Country</Label>
          <input placeholder="Enter your country" {...register("country")} />
          <FieldError>{errors.country?.message}</FieldError>
        </TextField>
      </div>
      <Button
        type="submit"
        className="flex self-end mt-3"
        isPending={isSubmitting}
        isDisabled={!isDirty}
      >
        Update profile
      </Button>
    </form>
  );
}
