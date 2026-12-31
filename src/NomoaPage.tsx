import { nomoaEmail, whatsappLink } from './contact';
import { MessageForm } from './MessageForm';
import { withBase } from './paths';
import { SiteFrame } from './SiteFrame';
import { Art, Band, Hero, type ArtName } from './ui';

// Content brought over from nomoaafrica.com.
const featured: { name: string; art: ArtName; alt: string; text: string; places: string }[] = [
  {
    name: 'Zimbabwe',
    art: 'photo-victoria-falls',
    alt: 'Victoria Falls dropping into the gorge at sunset, with spray rising',
    text: 'Feel the spray from the rainforest path at Victoria Falls, hike the misty Eastern Highlands, and look for rhino among the granite hills and rock paintings of Matobo.',
    places: 'Victoria Falls, Eastern Highlands, Matobo, Ramsar wetlands',
  },
  {
    name: 'Botswana',
    art: 'photo-okavango-delta',
    alt: 'A river looping through the green plains of the Okavango Delta, seen from the air',
    text: 'Cross the Okavango by mokoro, watch elephant herds from the Chobe River, and sleep out under the stars.',
    places: 'Okavango Delta, Chobe',
  },
  {
    name: 'Namibia',
    art: 'photo-namib-coast',
    alt: 'Orange sand dunes running down to the blue Atlantic in Namibia',
    text: 'Track desert elephants in Damaraland, see the engravings at Twyfelfontein, and walk the windswept Skeleton Coast.',
    places: 'Damaraland, Zambezi Region, Skeleton Coast',
  },
];

const elsewhere: { name: string; art: ArtName; alt: string; places: string }[] = [
  {
    name: 'Zambia',
    art: 'photo-lioness-zambia',
    alt: 'A young lioness lying in green grass',
    places: 'Livingstone, South Luangwa, Bangweulu Wetlands',
  },
  {
    name: 'South Africa',
    art: 'photo-wild-coast',
    alt: 'Hikers walking in single file above the surf on the Wild Coast',
    places: 'Cape Town, Wild Coast, iSimangaliso',
  },
  {
    name: 'Tanzania',
    art: 'photo-kilimanjaro',
    alt: 'Trekkers with backpacks climbing a rocky mountain slope',
    places: 'Serengeti, Kilimanjaro, Kilombero wetlands',
  },
  {
    name: 'Mauritius and Rodrigues',
    art: 'photo-le-morne-mauritius',
    alt: 'Le Morne mountain rising behind a turquoise lagoon in Mauritius',
    places: 'Lagoons, reefs, green hills and slow island life',
  },
];

const principles = [
  ['Environment', 'We look for trips and partners that take care of wildlife and landscapes.'],
  ['Community', 'We work with local guides and community-run lodges where we can.'],
  ['Good governance', 'Ask us who we work with on any trip, and what your price covers.'],
];

const sections = [
  ['#destinations', 'Destinations'],
  ['#accommodation', 'Accommodation'],
  ['#activities', 'Ground activities'],
  ['#communities', 'Communities'],
];

const activityPhotos: { art: ArtName; alt: string }[] = [
  { art: 'photo-game-drive', alt: 'An open safari vehicle carrying travellers across a desert plain' },
  { art: 'photo-balloons', alt: 'Three hot air balloons drifting over a river at sunrise' },
  { art: 'photo-canoe', alt: 'Two people paddling a canoe at dusk' },
];

const trips = [
  ['Victoria Falls Eco Adventure', 'Zimbabwe', '5 days'],
  ['Hot Air Balloon Safari', 'Zimbabwe', '1 day'],
  ['Sustainable Botswana Delta', 'Botswana', '8 days'],
  ['Kruger Conservation Safari', 'South Africa', '6 days'],
  ['Cape Town Community Tour', 'South Africa', '5 days'],
  ['Serengeti Eco Experience', 'Tanzania', '6 days'],
  ['Sustainable Kilimanjaro Trek', 'Tanzania', '9 days'],
  ['Maasai Cultural Immersion', 'Kenya', '4 days'],
  ['Ethiopian Coffee and Culture', 'Ethiopia', '7 days'],
];

const experiences = [
  ['On the water', 'Houseboat safaris, silent river cruises, canoeing, natural pools, trout and bream fishing'],
  ['On foot and on wheels', 'Walking safaris, mountain hiking, mountain biking, scenic bikeathons, quad biking, camping'],
  ['Culture and craft', 'Cultural walks, village festivals, stone carving workshops'],
  ['Food and gatherings', 'Bush dining, day picnics, local food, bush parties, family reunions'],
  ['Learning and giving back', 'Eco school trips, team building, tree planting, community gardens, sanctuary visits'],
];

export function NomoaPage() {
  return (
    <SiteFrame theme="nomoa">
      <Hero logo={withBase('/marks/nomoa.webp')}
        title="Nomoa"
        art="photo-giraffes-botswana"
        alt="Giraffes crossing a green plain in Botswana under tall evening clouds"
      >
        <p>
          ESG travel in Southern Africa and beyond. Safaris and community-led journeys that are good for the people who live there and the places you came to see.
        </p>
        <div className="actions">
          <a className="button" href="#plan">Plan a trip</a>
          <a className="text-link" href="#trips">See trip ideas</a>
        </div>
      </Hero>

      <Band>
        <nav className="jump" aria-label="On this page">
          {sections.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <h2>How we travel</h2>
        <dl className="facts">
          {principles.map(([title, text]) => (
            <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </Band>

      <Band tone="sand" id="destinations">
        <h2>Destinations</h2>
        <div className="places">
          {featured.map((place) => (
            <article key={place.name}>
              <Art name={place.art} alt={place.alt} sizes="(max-width: 780px) 100vw, 640px" />
              <div>
                <h3>{place.name}</h3>
                <p>{place.text}</p>
                <p className="muted">{place.places}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="places-more">
          {elsewhere.map((place) => (
            <article key={place.name}>
              <Art name={place.art} alt={place.alt} sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 280px" />
              <h3>{place.name}</h3>
              <p>{place.places}</p>
            </article>
          ))}
        </div>
        <p className="small photo-note">Photographs from Unsplash.</p>
      </Band>

      <Band id="trips">
        <div className="split">
          <div className="prose">
            <h2>Trip ideas</h2>
            <p>Use these as starting points. Dates, route and price are worked out with you, so ask for a current quote.</p>
          </div>
          <table className="table">
            <thead>
              <tr><th scope="col">Trip</th><th scope="col">Country</th><th scope="col">Length</th></tr>
            </thead>
            <tbody>
              {trips.map(([trip, country, length]) => (
                <tr key={trip}><th scope="row">{trip}</th><td>{country}</td><td>{length}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      <Band tone="sand" id="accommodation">
        <div className="split split-art">
          <Art
            name="photo-desert-suite"
            alt="A luxury lodge suite with a curved timber deck at sunset"
            sizes="(max-width: 780px) 100vw, 560px"
          />
          <div className="prose lead">
            <h2>Accommodation</h2>
            <p>Lodges, camps and community stays chosen to suit your trip.</p>
            <p><a href="#plan">Tell us how you like to stay</a></p>
          </div>
        </div>
      </Band>

      <Band tone="accent" id="activities">
        <div className="split">
          <h2>Ground activities</h2>
          <dl className="rows">
            {experiences.map(([title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
        <div className="photo-strip">
          {activityPhotos.map((photo) => (
            <Art key={photo.art} name={photo.art} alt={photo.alt} sizes="(max-width: 560px) 100vw, 390px" />
          ))}
        </div>
      </Band>

      <Band id="communities">
        <div className="split">
          <h2>Communities</h2>
          <div className="prose lead">
            <p>
              Tourism often passes straight through the communities and landscapes that make a place worth visiting. We try to do the opposite: local guides, community-run lodges where we can, and small groups that leave little behind.
            </p>
            <p>Our travel team is trained and experienced in looking after both local and international travellers.</p>
            <p>
              Our trips currently run as Inside Africa Safaris and are moving under the Nomoa name.
            </p>
          </div>
        </div>
      </Band>

      <Band tone="sand">
        <div className="split split-art">
          <Art
            name="photo-river-lodge"
            alt="A wooden lodge deck with a fire pit beside a quiet river"
            sizes="(max-width: 780px) 100vw, 560px"
          />
          <div className="prose lead">
            <h2>For lodges and operators</h2>
            <p>
              We are also building an ESG practice for tourism businesses: measuring carbon, reporting on community impact, cutting waste and energy costs, and preparing for certification.
            </p>
            <p><a href={whatsappLink('Hello Nomoa, I would like to talk about ESG for my tourism business.')}>Start an early conversation</a></p>
          </div>
        </div>
      </Band>

      <Band tone="ink" id="plan">
        <div className="split">
          <div className="prose">
            <h2>Plan a trip</h2>
            <p>Tell us roughly where and when. You can also write to <a href={`mailto:${nomoaEmail}`}>{nomoaEmail}</a>.</p>
            <p>
              Travel stories and packing tips are on the <a href="https://nomoaafrica.com/blog">Nomoa journal</a> while we move them here.
            </p>
          </div>
          <MessageForm
            subject="Trip enquiry"
            to={nomoaEmail}
            compose={(data) =>
              `Name: ${data.get('name')}\nTrip: ${data.get('trip')}\nWhen: ${data.get('when') || 'Flexible'}\nGroup size: ${data.get('group')}\n\n${data.get('notes') ?? ''}`.trim()
            }
          >
            <div className="form-row">
              <label>Your name<input name="name" autoComplete="name" required /></label>
              <label>
                Trip
                <select name="trip">
                  <option>Not sure yet</option>
                  {trips.map(([trip]) => <option key={trip}>{trip}</option>)}
                </select>
              </label>
            </div>
            <div className="form-row">
              <label>When<input name="when" placeholder="August 2027, or flexible…" /></label>
              <label>Group size<input name="group" type="number" min="1" inputMode="numeric" defaultValue="2" required /></label>
            </div>
            <label>Anything we should know?<textarea name="notes" rows={3} /></label>
          </MessageForm>
        </div>
      </Band>
    </SiteFrame>
  );
}
