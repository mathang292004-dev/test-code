/* eslint-disable no-console */
/**
 * ActionCard Component Usage Examples
 *
 * This file demonstrates various ways to use the ActionCard component
 * Copy and paste these examples into your page components
 */

import { CreateAccountIcon } from '@/assets/icons/dynamicIcons/CreateAccountIcon';
import { DownloadIcon } from '@/assets/icons/dynamicIcons/DownloadIcon';

import { ActionCard } from './index';

// ==========================================
// Example 1: Basic ActionCard
// ==========================================
export const BasicExample = () => (
  <ActionCard
    title="Make an Instructor Account"
    description="Create a free account to take the entire course, view the full set of teaching resources, and start onboarding students."
    buttonText="Create Account"
    onButtonClick={() => console.info('Create account clicked')}
  />
);

// ==========================================
// Example 2: ActionCard with Custom Width
// ==========================================
export const CustomWidthExample = () => (
  <div className="flex flex-col gap-6">
    {/* Fixed width in pixels */}
    <ActionCard
      title="Small Card (300px)"
      description="This card has a fixed width of 300 pixels."
      buttonText="Click Me"
      width={300}
    />

    {/* Percentage width */}
    <ActionCard
      title="Half Width Card (50%)"
      description="This card takes 50% of container width."
      buttonText="Action"
      width="50%"
    />

    {/* Full width */}
    <ActionCard
      title="Full Width Card"
      description="This card takes 100% of container width."
      buttonText="Submit"
      width="full"
    />
  </div>
);

// ==========================================
// Example 3: ActionCard with Custom Height
// ==========================================
export const CustomHeightExample = () => (
  <div className="flex gap-6">
    <ActionCard
      title="Tall Card"
      description="This card has a custom height."
      buttonText="Action"
      width={300}
      height={500}
    />

    <ActionCard
      title="Auto Height"
      description="This card has auto height based on content."
      buttonText="Action"
      width={300}
      height="auto"
    />
  </div>
);

// ==========================================
// Example 4: ActionCard with Icons
// ==========================================
export const WithIconsExample = () => {
  const customIcon = (
    <svg
      width="30"
      height="24"
      viewBox="0 0 30 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[30px] h-[24px] text-brand"
    >
      <path
        d="M12 6C13.6569 6 15 4.65685 15 3C15 1.34315 13.6569 0 12 0C10.3431 0 9 1.34315 9 3C9 4.65685 10.3431 6 12 6Z"
        fill="currentColor"
      />
      <path
        d="M18 21C18 18.24 15.54 16 12 16C8.46 16 6 18.24 6 21V24H18V21Z"
        fill="currentColor"
      />
      <path d="M24 8H21V5H19V8H16V10H19V13H21V10H24V8Z" fill="currentColor" />
    </svg>
  );

  return (
    <div className="flex gap-6">
      <ActionCard
        title="Card with Custom Icon"
        description="This card displays a custom SVG icon."
        buttonText="Create Account"
        icon={customIcon}
        buttonIcon={<CreateAccountIcon className="w-5 h-5 text-white" />}
        width={320}
      />

      <ActionCard
        title="Card with Download Icon"
        description="This card has a download button icon."
        buttonText="Download"
        buttonIcon={<DownloadIcon className="w-5 h-5 text-white" />}
        width={320}
      />
    </div>
  );
};

// ==========================================
// Example 5: Grid Layout with ActionCards
// ==========================================
export const GridLayoutExample = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
    <ActionCard
      title="Card 1"
      description="First card in the grid layout."
      buttonText="Action 1"
      width="full"
      onButtonClick={() => console.log('Card 1 clicked')}
    />
    <ActionCard
      title="Card 2"
      description="Second card in the grid layout."
      buttonText="Action 2"
      width="full"
      onButtonClick={() => console.log('Card 2 clicked')}
    />
    <ActionCard
      title="Card 3"
      description="Third card in the grid layout."
      buttonText="Action 3"
      width="full"
      onButtonClick={() => console.log('Card 3 clicked')}
    />
    <ActionCard
      title="Card 4"
      description="Fourth card in the grid layout."
      buttonText="Action 4"
      width="full"
      onButtonClick={() => console.log('Card 4 clicked')}
    />
    <ActionCard
      title="Card 5"
      description="Fifth card in the grid layout."
      buttonText="Action 5"
      width="full"
      onButtonClick={() => console.log('Card 5 clicked')}
    />
    <ActionCard
      title="Card 6"
      description="Sixth card in the grid layout."
      buttonText="Action 6"
      width="full"
      onButtonClick={() => console.log('Card 6 clicked')}
    />
  </div>
);

// ==========================================
// Example 6: Flex Layout with ActionCards
// ==========================================
export const FlexLayoutExample = () => (
  <div className="flex flex-col lg:flex-row gap-8 p-6">
    <ActionCard
      title="Flexible Card 1"
      description="This card grows to fill available space in flex layout."
      buttonText="Learn More"
      className="flex-1"
    />
    <ActionCard
      title="Flexible Card 2"
      description="This card also grows to fill available space."
      buttonText="Get Started"
      className="flex-1"
    />
  </div>
);

// ==========================================
// Example 7: Different Button Variants
// ==========================================
export const ButtonVariantsExample = () => (
  <div className="flex flex-col gap-6 p-6">
    <ActionCard
      title="Primary Button (Default)"
      description="This card uses the primary button variant."
      buttonText="Primary Action"
      buttonVariant="primary"
      width={350}
    />
    <ActionCard
      title="Secondary Button"
      description="This card uses the secondary button variant."
      buttonText="Secondary Action"
      buttonVariant="secondary"
      width={350}
    />
    <ActionCard
      title="Outline Button"
      description="This card uses the outline button variant."
      buttonText="Outline Action"
      buttonVariant="outline"
      width={350}
    />
  </div>
);

// ==========================================
// Example 8: Without Decorative Circle
// ==========================================
export const NoDecorativeCircleExample = () => (
  <div className="flex gap-6 p-6">
    <ActionCard
      title="With Decorative Circle"
      description="This card has the decorative purple circle."
      buttonText="Action"
      width={320}
    />
    <ActionCard
      title="Without Decorative Circle"
      description="This card has no decorative circle for a cleaner look."
      buttonText="Action"
      width={320}
      hideDecorativeCircle={true}
    />
  </div>
);

// ==========================================
// Example 9: Responsive Cards
// ==========================================
export const ResponsiveExample = () => (
  <div className="container mx-auto p-6">
    <h2 className="text-2xl font-bold mb-6">Responsive ActionCards</h2>

    {/* This will be 1 column on mobile, 2 on tablet, 3 on desktop */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((num) => (
        <ActionCard
          key={num}
          title={`Responsive Card ${num}`}
          description={`This card adapts to different screen sizes. Card number ${num}.`}
          buttonText={`Action ${num}`}
          width="full"
          onButtonClick={() => console.log(`Card ${num} clicked`)}
        />
      ))}
    </div>
  </div>
);

// ==========================================
// Example 10: Custom Styled Cards
// ==========================================
export const CustomStyledExample = () => (
  <div className="flex gap-6 p-6">
    <ActionCard
      title="Card with Custom Classes"
      description="This card has additional custom styling applied."
      buttonText="Custom Action"
      width={350}
      className="border-2 border-blue-500 bg-blue-50"
    />
    <ActionCard
      title="Another Custom Card"
      description="This card also has custom styling."
      buttonText="Action"
      width={350}
      className="shadow-2xl hover:shadow-3xl"
    />
  </div>
);

// ==========================================
// Example 11: Real-World Use Case
// ==========================================
export const RealWorldExample = () => {
  const handleCreateAccount = () => {
    console.log('Navigating to account creation...');
    // Navigate to account creation page
  };

  const handleDownloadResources = () => {
    console.log('Downloading resources...');
    // Trigger download
  };

  const handleScheduleDemo = () => {
    console.log('Opening demo scheduler...');
    // Open demo scheduling modal
  };

  const createIcon = (
    <svg width="30" height="24" viewBox="0 0 30 24" fill="none">
      <path
        d="M12 6C13.6569 6 15 4.65685 15 3C15 1.34315 13.6569 0 12 0C10.3431 0 9 1.34315 9 3C9 4.65685 10.3431 6 12 6Z"
        fill="currentColor"
        className="text-brand"
      />
      <path
        d="M18 21C18 18.24 15.54 16 12 16C8.46 16 6 18.24 6 21V24H18V21Z"
        fill="currentColor"
        className="text-brand"
      />
      <path
        d="M24 8H21V5H19V8H16V10H19V13H21V10H24V8Z"
        fill="currentColor"
        className="text-brand"
      />
    </svg>
  );

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Get Started with ThinkArguments
        </h2>

        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
          <ActionCard
            title="Create Your Account"
            description="Join thousands of educators using ThinkArguments. Get full access to our platform and teaching resources."
            buttonText="Sign Up Now"
            icon={createIcon}
            buttonIcon={<CreateAccountIcon className="w-5 h-5 text-white" />}
            onButtonClick={handleCreateAccount}
            className="flex-1"
          />

          <ActionCard
            title="Download Teaching Materials"
            description="Access our comprehensive library of teaching materials, lesson plans, and assessment tools."
            buttonText="Download Resources"
            buttonIcon={<DownloadIcon className="w-5 h-5 text-white" />}
            onButtonClick={handleDownloadResources}
            className="flex-1"
          />

          <ActionCard
            title="Schedule a Demo"
            description="See ThinkArguments in action. Book a personalized demo with our team to explore all features."
            buttonText="Book Demo"
            onButtonClick={handleScheduleDemo}
            className="flex-1"
          />
        </div>
      </div>
    </section>
  );
};
