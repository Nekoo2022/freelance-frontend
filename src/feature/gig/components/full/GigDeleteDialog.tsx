import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertDialogTitle,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTrigger,
} from "@/src/shared/ui/AlertDialog";
import { Button } from "@/src/shared/ui/Button-2";
import { useDeleteGigMutation } from "@/src/graphql/generated/output";

export function GigDeleteDialog({ gigId }: { gigId: string }) {
  const router = useRouter();

  const [removeKwork] = useDeleteGigMutation({
    onCompleted() {
      router.back();
      toast.success("Кворк успешно удален");
    },
    onError() {
      toast.error("Ошибка при удалении кворка");
    },
  });

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" className="w-full">
          Удалить кворк
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Вы уверены, что хотите удалить кворк?</AlertDialogTitle>
          <AlertDialogDescription>
            Это дествие нельзя будет отменить, кворк действительно будет удален
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Отмена</AlertDialogCancel>
          <AlertDialogAction onClick={() => removeKwork({ variables: { gigId } })}>Удалить</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
