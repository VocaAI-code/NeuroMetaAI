import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function AboutDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          About
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">About NeuroGride</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 text-muted-foreground">
          <p>
            NeuroGride is a next-generation AI assistant designed to revolutionize how you work, 
            create, and communicate. Our mission is to make AI accessible, helpful, and secure for everyone.
          </p>
          
          <div className="space-y-2">
            <h4 className="font-semibold text-foreground">Our Team</h4>
            <p>
              Founded by a team of AI researchers and engineers passionate about 
              building technology that empowers people to do their best work.
            </p>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold text-foreground">Company</h4>
            <p>
              NeuroGride Technologies Inc.<br />
              Building the future of human-AI collaboration.
            </p>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold text-foreground">Contact</h4>
            <p>
              Email: contact@NeuroGride.ai<br />
              Support: support@NeuroGride.ai
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
