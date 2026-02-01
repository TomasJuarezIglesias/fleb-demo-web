import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeLogo } from "@/components/ui/ThemeLogo";

export function LoginForm() {
  return (
    <div className="relative flex w-90 flex-col items-center gap-6">
      <div className="w-full rounded-2xl border border-border/60 shadow-lg overflow-hidden">
        <Card className="border-0 shadow-none">
          <CardHeader className="relative flex items-center justify-center py-2">
            <div className="absolute left-6 pb-0">
                <ThemeLogo
                    width={70}
                    height={70} />
            </div>

            <CardTitle className="text-2xl text-center">
              Iniciar sesión
            </CardTitle>
          </CardHeader>


          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label className="ml-1" htmlFor="email">Email</Label>
              <Input id="email" type="email" className="rounded-xl"/>
            </div>

            <div className="space-y-1">
              <Label className="ml-1" htmlFor="password">Contraseña</Label>
              <Input id="password" type="password" className="rounded-xl" />
            </div>

             <Button variant="link" className="text-blue-900 px-0 my-0 ml-1">
                Olvidé mi contraseña
            </Button>

            <Button className="rounded-full w-full">
              Entrar
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}