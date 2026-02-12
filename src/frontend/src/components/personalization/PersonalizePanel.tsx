import { useState } from 'react';
import { usePersonalization, type Audience, type RiskFocus, type ContentDepth } from '../../personalization/PersonalizationContext';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function PersonalizePanel() {
  const {
    audience,
    riskFocusAreas,
    contentDepth,
    setAudience,
    setRiskFocusAreas,
    setContentDepth,
    resetToDefaults,
  } = usePersonalization();

  const [localAudience, setLocalAudience] = useState<Audience>(audience);
  const [localFocusAreas, setLocalFocusAreas] = useState<RiskFocus[]>(riskFocusAreas);
  const [localDepth, setLocalDepth] = useState<ContentDepth>(contentDepth);

  const handleApply = () => {
    setAudience(localAudience);
    setRiskFocusAreas(localFocusAreas);
    setContentDepth(localDepth);
  };

  const handleReset = () => {
    resetToDefaults();
    setLocalAudience('analyst');
    setLocalFocusAreas(['investment', 'market', 'credit']);
    setLocalDepth('overview');
  };

  const toggleFocusArea = (area: RiskFocus) => {
    setLocalFocusAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  return (
    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Personalize Your Experience</DialogTitle>
        <DialogDescription>
          Customize the content to match your role, interests, and preferred level of detail.
        </DialogDescription>
      </DialogHeader>

      <Tabs defaultValue="audience" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="audience">Audience</TabsTrigger>
          <TabsTrigger value="focus">Focus Areas</TabsTrigger>
          <TabsTrigger value="depth">Depth</TabsTrigger>
        </TabsList>

        <TabsContent value="audience" className="space-y-4 pt-4">
          <div>
            <Label className="text-base font-semibold mb-4 block">I am a...</Label>
            <RadioGroup value={localAudience} onValueChange={(v) => setLocalAudience(v as Audience)}>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="investor" id="investor" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="investor" className="font-medium cursor-pointer">
                      Investor
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Focus on portfolio risk, returns, and investment strategies
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="analyst" id="analyst" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="analyst" className="font-medium cursor-pointer">
                      Risk Analyst
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Technical analysis, modeling, and quantitative methods
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="executive" id="executive" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="executive" className="font-medium cursor-pointer">
                      Executive
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Strategic oversight, governance, and decision frameworks
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="risk-manager" id="risk-manager" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="risk-manager" className="font-medium cursor-pointer">
                      Risk Manager
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Operational risk management, controls, and frameworks
                    </p>
                  </div>
                </div>
              </div>
            </RadioGroup>
          </div>
        </TabsContent>

        <TabsContent value="focus" className="space-y-4 pt-4">
          <div>
            <Label className="text-base font-semibold mb-4 block">
              I'm interested in... (select all that apply)
            </Label>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                <Checkbox
                  id="investment"
                  checked={localFocusAreas.includes('investment')}
                  onCheckedChange={() => toggleFocusArea('investment')}
                  className="mt-1"
                />
                <div className="flex-1">
                  <Label htmlFor="investment" className="font-medium cursor-pointer">
                    Investment Risk
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Portfolio construction, liquidity, concentration, and performance
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                <Checkbox
                  id="market"
                  checked={localFocusAreas.includes('market')}
                  onCheckedChange={() => toggleFocusArea('market')}
                  className="mt-1"
                />
                <div className="flex-1">
                  <Label htmlFor="market" className="font-medium cursor-pointer">
                    Market Risk
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    VaR, sensitivities, hedging strategies, and market limits
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                <Checkbox
                  id="credit"
                  checked={localFocusAreas.includes('credit')}
                  onCheckedChange={() => toggleFocusArea('credit')}
                  className="mt-1"
                />
                <div className="flex-1">
                  <Label htmlFor="credit" className="font-medium cursor-pointer">
                    Credit Risk
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    PD/LGD/EAD, underwriting, counterparty risk, and early warnings
                  </p>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="depth" className="space-y-4 pt-4">
          <div>
            <Label className="text-base font-semibold mb-4 block">Content depth preference</Label>
            <RadioGroup value={localDepth} onValueChange={(v) => setLocalDepth(v as ContentDepth)}>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="overview" id="overview" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="overview" className="font-medium cursor-pointer">
                      Overview
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      High-level summaries and key concepts
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="advanced" id="advanced" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="advanced" className="font-medium cursor-pointer">
                      Advanced
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Technical details, methodologies, and implementation guidance
                    </p>
                  </div>
                </div>
              </div>
            </RadioGroup>
          </div>
        </TabsContent>
      </Tabs>

      <DialogFooter className="flex-col sm:flex-row gap-2">
        <Button variant="outline" onClick={handleReset}>
          Reset to Defaults
        </Button>
        <Button onClick={handleApply}>Apply Preferences</Button>
      </DialogFooter>
    </DialogContent>
  );
}
