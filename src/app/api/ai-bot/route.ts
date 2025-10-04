import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '@/env';

interface ConversationMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

// Function to get AI response using Gemini API
async function getGeminiResponse(message: string, conversationHistory: ConversationMessage[]): Promise<string> {
  try {
    if (!env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not configured');
    }

    const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
    let lastError: Error | null = null;


    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash-exp",
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        }
      });

      // Build context from conversation history
      let context = "You are a NASA AI Assistant specializing in space exploration, research, and data analysis. ";
      context += "Provide helpful, accurate information about NASA missions, space science, and space exploration. ";
      context += "Keep responses informative but accessible to general audiences.\n\n";

      if (conversationHistory.length > 0) {
        context += "Previous conversation context:\n";
        conversationHistory.slice(-3).forEach(msg => {
          context += `${msg.type === 'user' ? 'User' : 'Assistant'}: ${msg.content}\n`;
        });
        context += "\n";
      }

      context += `Current user question: ${message}`;

      const result = await model.generateContent(context);
      const response = await result.response;
      return response.text();

    } catch (error) {
      lastError = error as Error;
      console.log(`Model failed:`, error);

    }


    throw lastError || new Error('All Gemini models failed');

  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
}

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    let response = '';
    let visualizations = [];

    // Try to use Gemini API first
    try {
      console.log('Attempting to use Gemini API...');
      response = await getGeminiResponse(message, conversationHistory || []);
      console.log('✅ Gemini API response received');
    } catch (geminiError) {
      console.log('❌ Gemini API failed, falling back to hardcoded responses:', geminiError);

      // Fallback to hardcoded responses
      const lowerMessage = message.toLowerCase().trim();

      // Advanced keyword matching with context awareness
      if (lowerMessage.includes('mission') || lowerMessage.includes('spacecraft') || lowerMessage.includes('program') || lowerMessage.includes('artemis') || lowerMessage.includes('dart')) {
        response = `🚀 **Current NASA Missions & Programs:**

**Artemis Program** - Returning humans to the Moon
• Artemis I: Uncrewed test flight (completed 2022)
• Artemis II: First crewed mission around Moon (2025)
• Artemis III: First human Moon landing since 1972 (2025)
• Lunar Gateway: Space station orbiting the Moon

**Mars Exploration**
• Perseverance Rover: Searching for signs of ancient life
• Ingenuity Helicopter: First powered flight on Mars
• Mars Sample Return: Bringing samples back to Earth

**Space Telescopes**
• James Webb Space Telescope: Observing the early universe
• Hubble Space Telescope: Still making discoveries
• Nancy Grace Roman Space Telescope: Dark energy research

**International Space Station**
• Continuous human presence since 2000
• International cooperation with 15+ countries
• Microgravity research laboratory

Which specific mission interests you most?`;

        visualizations.push({
          type: 'bar',
          title: 'NASA Mission Timeline 2020-2025',
          data: {
            labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [{
              label: 'Missions Launched',
              data: [8, 12, 15, 18, 22, 25],
              backgroundColor: '#0B3D91',
              borderColor: '#0B3D91'
            }]
          },
          config: getVisualizationConfig('bar')
        });
      }
      else if (lowerMessage.includes('mars') || lowerMessage.includes('red planet') || lowerMessage.includes('perseverance') || lowerMessage.includes('rover') || lowerMessage.includes('ingenuity')) {
        response = `🔴 **Mars Exploration - Our Next Frontier:**

**Current Active Missions:**
• **Perseverance Rover** (2021-present): Collecting rock samples, searching for ancient life
• **Ingenuity Helicopter**: First powered flight on another planet (72+ flights)
• **Curiosity Rover** (2012-present): Studying Mars geology and climate
• **Mars Reconnaissance Orbiter**: High-resolution imaging and weather monitoring

**Future Missions:**
• **Mars Sample Return** (2030s): Bringing Perseverance samples to Earth
• **Human Mars Mission**: Planning for 2030s-2040s
• **Mars Ice Mapper**: Searching for water resources

**Key Discoveries:**
• Evidence of ancient water and lake systems
• Organic molecules in Martian rocks
• Seasonal methane releases
• Underground ice deposits

**Why Mars?**
• Most Earth-like planet in our solar system
• Potential for past or present life
• Future human colonization target
• Testing ground for deep space technology

What aspect of Mars exploration fascinates you most?`;

        visualizations.push({
          type: 'line',
          title: 'Mars Mission Success Rate Over Time',
          data: {
            labels: ['2000', '2005', '2010', '2015', '2020', '2025'],
            datasets: [{
              label: 'Mission Success Rate (%)',
              data: [60, 75, 80, 85, 90, 95],
              borderColor: '#E03C31',
              backgroundColor: '#E03C31'
            }]
          },
          config: getVisualizationConfig('line')
        });
      }
      else if (lowerMessage.includes('space station') || lowerMessage.includes('iss') || lowerMessage.includes('station') || lowerMessage.includes('orbit')) {
        response = `🌍 **International Space Station - Humanity's Home in Space:**

**Station Specifications:**
• **Size**: 109m x 73m (larger than a football field)
• **Speed**: 17,500 mph (orbits Earth every 90 minutes)
• **Altitude**: 408 km above Earth
• **Crew**: 6-7 astronauts from multiple countries
• **Continuous occupation**: Since November 2000

**International Partners:**
• NASA (United States)
• Roscosmos (Russia)
• ESA (European Space Agency)
• JAXA (Japan)
• CSA (Canada)

**Research Areas:**
• **Human Health**: Effects of long-duration spaceflight
• **Biology**: Plant and animal growth in microgravity
• **Physics**: Fluid dynamics and combustion
• **Earth Science**: Climate monitoring and disaster response
• **Technology**: Advanced life support systems

**Notable Achievements:**
• Longest single spaceflight: 437 days (Valeri Polyakov)
• Most spacewalks: 10 (Anatoly Solovyev)
• First space tourist: Dennis Tito (2001)
• First all-female spacewalk (2019)

**Future Plans:**
• Commercial crew and cargo missions
• Private astronaut missions
• Gateway to Moon and Mars missions

The ISS represents the pinnacle of international cooperation in space!`;

        visualizations.push({
          type: 'pie',
          title: 'ISS Research Distribution',
          data: {
            labels: ['Human Research', 'Biology', 'Physics', 'Earth Science', 'Technology'],
            datasets: [{
              data: [35, 25, 20, 15, 5],
              backgroundColor: ['#0B3D91', '#E03C31', '#4CAF50', '#FF9800', '#9C27B0']
            }]
          },
          config: getVisualizationConfig('pie')
        });
      }
      else if (lowerMessage.includes('astronaut') || lowerMessage.includes('crew') || lowerMessage.includes('space travel') || lowerMessage.includes('pilot')) {
        response = `👨‍🚀 **Astronauts - Heroes of Space Exploration:**

**Astronaut Selection & Training:**
• **Physical Requirements**: Excellent health, 20/20 vision, height 5'2"-6'3"
• **Education**: Advanced degree in STEM field
• **Training Duration**: 2+ years of intensive preparation
• **Skills**: Piloting, engineering, medicine, science

**Types of Astronauts:**
• **Commander**: Mission leader, responsible for crew safety
• **Pilot**: Spacecraft operations and navigation
• **Mission Specialist**: Scientific experiments and spacewalks
• **Payload Specialist**: Specific experiment expertise

**Training Includes:**
• **Survival Training**: Desert, water, jungle environments
• **Spacewalk Practice**: Underwater training in neutral buoyancy
• **Language Skills**: Russian for ISS missions
• **Emergency Procedures**: Fire, depressurization, medical emergencies

**Life in Space:**
• **Exercise**: 2+ hours daily to combat muscle/bone loss
• **Sleep**: 8 hours in sleeping bags attached to walls
• **Food**: Dehydrated meals, some fresh vegetables
• **Hygiene**: Sponge baths, special shampoo, no running water

**Famous Astronauts:**
• **Neil Armstrong**: First person on Moon
• **Sally Ride**: First American woman in space
• **John Glenn**: First American to orbit Earth
• **Buzz Aldrin**: Second person on Moon

**Current Active Astronauts:**
• **Peggy Whitson**: Most time in space (665 days)
• **Scott Kelly**: One-year mission twin study
• **Christina Koch**: Longest single spaceflight by woman

Astronauts are the ultimate explorers, pushing human boundaries!`;
      }
      else if (lowerMessage.includes('moon') || lowerMessage.includes('lunar') || lowerMessage.includes('artemis') || lowerMessage.includes('apollo')) {
        response = `🌙 **The Moon - Our Gateway to the Solar System:**

**Artemis Program - Back to the Moon:**
• **Artemis I** (2022): Uncrewed test flight around Moon ✅
• **Artemis II** (2025): First crewed mission around Moon
• **Artemis III** (2025): First human Moon landing since 1972
• **Lunar Gateway**: Space station orbiting the Moon
• **Sustainable Presence**: Permanent human base on Moon

**Why Return to the Moon?**
• **Testing Ground**: For Mars mission technologies
• **Resources**: Water ice at lunar poles
• **Science**: Understanding solar system formation
• **Stepping Stone**: To Mars and beyond

**Lunar Gateway Station:**
• **Orbit**: Near-rectilinear halo orbit around Moon
• **Modules**: Power, propulsion, habitation, logistics
• **Crew**: 4 astronauts for 30-90 day missions
• **Launch**: 2024-2025 timeframe

**Moon Facts:**
• **Distance**: 238,900 miles from Earth
• **Size**: 1/4 Earth's diameter
• **Gravity**: 1/6 Earth's gravity
• **Temperature**: -280°F to +260°F
• **Day Length**: 29.5 Earth days

**Apollo Legacy:**
• **12 Astronauts** walked on Moon (1969-1972)
• **382 kg** of lunar samples returned
• **Apollo 11**: First human Moon landing (July 20, 1969)
• **Apollo 17**: Last human Moon landing (December 1972)

**Future Lunar Base:**
• **Location**: South Pole (permanent sunlight, water ice)
• **Power**: Solar panels, nuclear reactors
• **Life Support**: Closed-loop systems
• **Transportation**: Reusable lunar landers

The Moon is our stepping stone to Mars and the stars!`;
      }
      else if (lowerMessage.includes('telescope') || lowerMessage.includes('webb') || lowerMessage.includes('james webb') || lowerMessage.includes('hubble') || lowerMessage.includes('observatory')) {
        response = `🔭 **Space Telescopes - Our Eyes on the Universe:**

**James Webb Space Telescope (JWST):**
• **Launch**: December 25, 2021
• **Location**: 1 million miles from Earth (L2 point)
• **Wavelength**: Infrared (0.6-28.3 micrometers)
• **Mirror**: 6.5m gold-coated beryllium segments
• **Temperature**: -370°F (colder than liquid nitrogen)

**JWST Discoveries:**
• **Oldest Galaxies**: 13.5+ billion years old
• **Exoplanet Atmospheres**: Water, carbon dioxide, methane
• **Star Formation**: Detailed views of stellar nurseries
• **Black Holes**: Supermassive black holes in early universe

**Hubble Space Telescope:**
• **Launch**: April 24, 1990
• **Orbit**: 340 miles above Earth
• **Wavelength**: Visible, ultraviolet, near-infrared
• **Mirror**: 2.4m diameter
• **Servicing**: 5 astronaut repair missions

**Other Major Telescopes:**
• **Chandra X-ray Observatory**: High-energy universe
• **Spitzer Space Telescope**: Infrared astronomy (retired 2020)
• **Kepler Space Telescope**: Exoplanet hunter (retired 2018)
• **TESS**: Transiting Exoplanet Survey Satellite

**Future Telescopes:**
• **Nancy Grace Roman**: Dark energy and exoplanets (2027)
• **LUVOIR**: Large UV/Optical/IR Surveyor (2030s)
• **HabEx**: Habitable Exoplanet Observatory (2030s)

**Key Discoveries:**
• **Expanding Universe**: Hubble's law
• **Dark Energy**: Accelerating expansion
• **Exoplanets**: 5000+ confirmed planets
• **Black Holes**: Supermassive black holes in galaxy centers

Space telescopes reveal the universe's deepest secrets!`;
      }
      else if (lowerMessage.includes('research') || lowerMessage.includes('science') || lowerMessage.includes('data') || lowerMessage.includes('study') || lowerMessage.includes('experiment')) {
        response = `🔬 **NASA Research - Advancing Human Knowledge:**

**Space Biology Research:**
• **Human Health**: Effects of microgravity on bones, muscles, immune system
• **Plant Growth**: Growing food in space for long missions
• **Animal Studies**: Understanding biological processes in space
• **Tissue Engineering**: Growing organs in microgravity

**Earth Science:**
• **Climate Change**: Monitoring global temperature, ice sheets, sea levels
• **Weather Prediction**: Hurricane tracking, severe weather warnings
• **Natural Disasters**: Earthquake, volcano, flood monitoring
• **Air Quality**: Pollution tracking and health impacts

**Astrophysics:**
• **Dark Matter**: Understanding the universe's invisible mass
• **Dark Energy**: Why the universe is expanding faster
• **Black Holes**: Studying these mysterious objects
• **Gravitational Waves**: Ripples in spacetime

**Technology Development:**
• **Advanced Materials**: Super-lightweight, super-strong materials
• **Robotics**: Autonomous systems for space exploration
• **Life Support**: Closed-loop systems for long missions
• **Propulsion**: Ion drives, nuclear propulsion, solar sails

**International Space Station Research:**
• **Microgravity Experiments**: Physics impossible on Earth
• **Human Research**: Preparing for Mars missions
• **Technology Testing**: New systems for space exploration
• **Educational Outreach**: Inspiring next generation

**Research Impact:**
• **Medical Advances**: Cancer treatments, osteoporosis research
• **Earth Benefits**: GPS, weather satellites, disaster response
• **Economic Impact**: $7 return for every $1 invested
• **Inspiration**: STEM education and career development

NASA research benefits life on Earth and in space!`;

        visualizations.push({
          type: 'scatter',
          title: 'Research Impact vs Investment',
          data: {
            datasets: [{
              label: 'NASA Research ROI',
              data: [
                { x: 1, y: 7 },
                { x: 2, y: 14 },
                { x: 3, y: 21 },
                { x: 4, y: 28 },
                { x: 5, y: 35 }
              ],
              backgroundColor: '#0B3D91'
            }]
          },
          config: getVisualizationConfig('scatter')
        });
      }
      else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey') || lowerMessage.includes('start')) {
        response = `Hello! I'm your NASA AI Assistant. I can help you explore:

🚀 **NASA Missions** - Artemis, Mars rovers, James Webb Telescope
🔴 **Mars Exploration** - Perseverance rover, future human missions  
🌍 **Space Station** - ISS research and international cooperation
👨‍🚀 **Astronauts** - What they do and how they train
🌙 **Moon Missions** - Artemis program and lunar exploration
🔭 **Space Telescopes** - James Webb and other observatories
🔬 **Research** - Space science and technology development

What would you like to know about?`;
      }
      else {
        response = `I'm your NASA AI Assistant! I can help you explore:

🚀 **NASA Missions** - Artemis, Mars rovers, James Webb Telescope
🔴 **Mars Exploration** - Perseverance rover, future human missions  
🌍 **Space Station** - ISS research and international cooperation
👨‍🚀 **Astronauts** - What they do and how they train
🌙 **Moon Missions** - Artemis program and lunar exploration
🔭 **Space Telescopes** - James Webb and other observatories
🔬 **Research** - Space science and technology development

What would you like to know about?`;
      }
    } // End of fallback logic

    return NextResponse.json({
      response: response,
      data: {
        timestamp: new Date().toISOString(),
        model: 'nasa-assistant',
        conversationId: Date.now().toString()
      },
      visualizations
    });

  } catch (error) {
    console.error('AI Bot API Error:', error);

    return NextResponse.json({
      response: `I'm your NASA AI Assistant! I can help you explore NASA data, research, and space exploration topics. 

What would you like to know about? I can help with:
- NASA missions and spacecraft
- Space research and discoveries  
- Astronaut health and space medicine
- Mars exploration and findings
- International Space Station research
- And much more!

Please ask me anything about NASA and space exploration!`,
      data: {
        timestamp: new Date().toISOString(),
        model: 'fallback',
        conversationId: Date.now().toString()
      },
      visualizations: []
    });
  }
}

function generateSampleData(chartType: string) {
  switch (chartType) {
    case 'line':
      return {
        labels: ['2020', '2021', '2022', '2023', '2024'],
        datasets: [{
          label: 'NASA Missions Launched',
          data: [12, 15, 18, 22, 25],
          borderColor: '#0B3D91',
          backgroundColor: '#0B3D91'
        }]
      };
    case 'bar':
      return {
        labels: ['Mars', 'Moon', 'ISS', 'Deep Space', 'Earth Science'],
        datasets: [{
          label: 'Research Publications',
          data: [45, 38, 52, 28, 67],
          backgroundColor: ['#0B3D91', '#E03C31', '#4CAF50', '#FF9800', '#9C27B0']
        }]
      };
    case 'pie':
      return {
        labels: ['Space Biology', 'Physics', 'Engineering', 'Astronomy', 'Other'],
        datasets: [{
          data: [30, 25, 20, 15, 10],
          backgroundColor: ['#0B3D91', '#E03C31', '#4CAF50', '#FF9800', '#9C27B0']
        }]
      };
    case 'scatter':
      return {
        datasets: [{
          label: 'Mission Duration vs Success Rate',
          data: [
            { x: 30, y: 85 },
            { x: 60, y: 92 },
            { x: 90, y: 88 },
            { x: 120, y: 95 },
            { x: 180, y: 90 }
          ],
          backgroundColor: '#0B3D91'
        }]
      };
    default:
      return {
        labels: ['Data Point 1', 'Data Point 2', 'Data Point 3'],
        datasets: [{
          label: 'Sample Data',
          data: [10, 20, 30],
          backgroundColor: '#0B3D91'
        }]
      };
  }
}

function getVisualizationConfig(chartType: string) {
  return {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#ffffff'
        }
      }
    },
    scales: chartType !== 'pie' ? {
      x: {
        ticks: { color: '#ffffff' },
        grid: { color: '#333333' }
      },
      y: {
        ticks: { color: '#ffffff' },
        grid: { color: '#333333' }
      }
    } : {}
  };
}