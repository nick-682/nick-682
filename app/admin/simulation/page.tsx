"use client"

import { useState, useEffect } from "react"
import {
  Play,
  Pause,
  RotateCcw,
  Upload,
  Link2,
  Warehouse,
  Truck,
  CheckCircle2,
  ArrowRight,
  Package,
} from "lucide-react"

import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import { flowSimulationSteps } from "@/lib/data"
import type { FlowStep } from "@/lib/types"

function StepCard({ step, isActive, isCompleted }: { step: FlowStep; isActive: boolean; isCompleted: boolean }) {
  const icons = {
    1: Upload,
    2: Link2,
    3: Warehouse,
    4: Truck,
  }
  const Icon = icons[step.step as keyof typeof icons] || Package

  return (
    <Card
      className={`transition-all ${
        isActive
          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
          : isCompleted
          ? "border-emerald-500/30 bg-emerald-500/5"
          : "opacity-50"
      }`}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              isCompleted
                ? "bg-emerald-500/20 text-emerald-400"
                : isActive
                ? "bg-primary/20 text-primary"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <Icon className="h-5 w-5" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                STEP {step.step}
              </span>
              {isActive && (
                <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs font-medium text-primary">
                  In Progress
                </span>
              )}
            </div>
            <h3 className="mt-1 font-semibold">{step.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
            {step.data && (
              <div className="mt-3 flex flex-wrap gap-2">
                {step.data.quantity && (
                  <span className="rounded-full bg-muted px-2 py-1 text-xs">
                    {step.data.quantity.toLocaleString()} kg
                  </span>
                )}
                {step.data.cropType && (
                  <span className="rounded-full bg-muted px-2 py-1 text-xs">
                    {step.data.cropType}
                  </span>
                )}
                {step.data.fromParish && (
                  <span className="rounded-full bg-muted px-2 py-1 text-xs">
                    From: {step.data.fromParish}
                  </span>
                )}
                {step.data.toParish && (
                  <span className="rounded-full bg-muted px-2 py-1 text-xs">
                    To: {step.data.toParish}
                  </span>
                )}
                {step.data.matched && (
                  <span className="rounded-full bg-emerald-500/20 px-2 py-1 text-xs text-emerald-400">
                    Matched: {step.data.matched.toLocaleString()} kg
                  </span>
                )}
                {step.data.remaining && (
                  <span className="rounded-full bg-amber-500/20 px-2 py-1 text-xs text-amber-400">
                    Remaining: {step.data.remaining.toLocaleString()} kg
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function FlowVisualization({ currentStep }: { currentStep: number }) {
  const steps = [
    { icon: Upload, label: "Farmer Upload", color: "amber" },
    { icon: Link2, label: "Match Buyers", color: "emerald" },
    { icon: Warehouse, label: "Route Excess", color: "purple" },
    { icon: Truck, label: "Delivery", color: "blue" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Flow Visualization</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep
            const isActive = index === currentStep - 1
            const Icon = step.icon

            return (
              <div key={step.label} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full transition-all ${
                      isCompleted
                        ? "bg-emerald-500/20 text-emerald-400"
                        : isActive
                        ? `bg-${step.color}-500/20 text-${step.color}-400 ring-2 ring-${step.color}-500/30`
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-6 w-6" />
                    ) : (
                      <Icon className="h-6 w-6" />
                    )}
                  </div>
                  <span className="mt-2 text-xs font-medium text-muted-foreground">
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`mx-2 h-0.5 w-8 lg:w-16 ${
                      index < currentStep - 1 ? "bg-emerald-500" : "bg-border"
                    }`}
                  />
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export default function FlowSimulationPage() {
  const { user } = useAuth()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [steps, setSteps] = useState<FlowStep[]>(flowSimulationSteps)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isPlaying && currentStep < steps.length) {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length) {
            setIsPlaying(false)
            return prev
          }
          return prev + 1
        })
      }, 2000)
    }

    return () => clearInterval(interval)
  }, [isPlaying, currentStep, steps.length])

  const handlePlay = () => {
    if (currentStep >= steps.length) {
      setCurrentStep(0)
    }
    setIsPlaying(true)
  }

  const handlePause = () => {
    setIsPlaying(false)
  }

  const handleReset = () => {
    setIsPlaying(false)
    setCurrentStep(0)
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="flex h-screen bg-background">
        <AppSidebar />
        <main className="flex flex-1 items-center justify-center">
          <p className="text-muted-foreground">Please switch to Admin view</p>
        </main>
      </div>
    )
  }

  const progress = (currentStep / steps.length) * 100

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Flow Simulation</h1>
              <p className="text-muted-foreground">
                Visualize the produce redistribution flow from farmer to delivery
              </p>
            </div>
            <div className="flex items-center gap-2">
              {isPlaying ? (
                <Button variant="outline" onClick={handlePause}>
                  <Pause className="mr-2 h-4 w-4" />
                  Pause
                </Button>
              ) : (
                <Button onClick={handlePlay}>
                  <Play className="mr-2 h-4 w-4" />
                  {currentStep >= steps.length ? "Replay" : currentStep === 0 ? "Start" : "Resume"}
                </Button>
              )}
              <Button variant="outline" onClick={handleReset}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
          </div>

          {/* Progress */}
          <Card className="mb-6">
            <CardContent className="py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">
                  Step {Math.min(currentStep, steps.length)} of {steps.length}
                </span>
              </div>
              <Progress value={progress} className="mt-2" />
            </CardContent>
          </Card>

          {/* Flow Visualization */}
          <div className="mb-6">
            <FlowVisualization currentStep={currentStep} />
          </div>

          {/* Steps */}
          <div className="grid gap-4 lg:grid-cols-2">
            {steps.map((step, index) => (
              <StepCard
                key={step.step}
                step={step}
                isActive={index === currentStep - 1 || (index === currentStep && isPlaying)}
                isCompleted={index < currentStep - 1 || (index < currentStep && !isPlaying)}
              />
            ))}
          </div>

          {/* Summary */}
          {currentStep >= steps.length && (
            <Card className="mt-6 border-emerald-500/30 bg-emerald-500/5">
              <CardContent className="py-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20">
                    <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-emerald-400">
                      Flow Complete
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      5 tons of tomatoes successfully redistributed: 3 tons to buyers, 2 tons to storage.
                      Zero waste achieved.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
