export default function About() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-light tracking-wide mb-4" data-testid="text-about-title">
            About MOIRA
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-about-subtitle">
            Discover the story behind our commitment to timeless design and sustainable fashion
          </p>
        </div>

        {/* Brand Story */}
        <section className="mb-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=1200" 
                alt="MOIRA craftsmanship" 
                className="w-full h-96 lg:h-[500px] object-cover" 
              />
            </div>
            
            <div>
              <h2 className="text-2xl font-light tracking-wide mb-6" data-testid="text-philosophy-title">
                Our Philosophy
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p data-testid="text-philosophy-p1">
                  MOIRA was born from a desire to create clothing that transcends fleeting trends. 
                  We believe in the power of simplicity, the beauty of quality craftsmanship, 
                  and the importance of mindful consumption.
                </p>
                <p data-testid="text-philosophy-p2">
                  Each piece in our collection is thoughtfully designed and ethically produced, 
                  using only the finest sustainable materials. We partner with artisans who 
                  share our commitment to excellence and environmental responsibility.
                </p>
                <p data-testid="text-philosophy-p3">
                  Our minimalist aesthetic isn't just about style—it's a way of life. 
                  We create versatile pieces that work together seamlessly, allowing you 
                  to build a curated wardrobe that reflects your values and personal style.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-muted/30 rounded-sm">
              <div className="text-3xl font-light mb-2" data-testid="text-stat-sustainable">100%</div>
              <div className="text-sm text-muted-foreground">Sustainable Materials</div>
            </div>
            <div className="p-6 bg-muted/30 rounded-sm">
              <div className="text-3xl font-light mb-2" data-testid="text-stat-partners">50+</div>
              <div className="text-sm text-muted-foreground">Artisan Partners</div>
            </div>
            <div className="p-6 bg-muted/30 rounded-sm">
              <div className="text-3xl font-light mb-2" data-testid="text-stat-customers">5k+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-2xl font-light tracking-wide mb-8 text-center" data-testid="text-values-title">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 border border-border rounded-sm">
              <h3 className="text-lg font-medium mb-4" data-testid="text-value-sustainability-title">
                Sustainability
              </h3>
              <p className="text-muted-foreground" data-testid="text-value-sustainability-desc">
                We're committed to reducing our environmental impact through responsible sourcing, 
                ethical production, and creating pieces designed to last a lifetime.
              </p>
            </div>
            <div className="p-6 border border-border rounded-sm">
              <h3 className="text-lg font-medium mb-4" data-testid="text-value-craftsmanship-title">
                Craftsmanship
              </h3>
              <p className="text-muted-foreground" data-testid="text-value-craftsmanship-desc">
                Every piece is meticulously crafted by skilled artisans who share our passion 
                for excellence and attention to detail.
              </p>
            </div>
            <div className="p-6 border border-border rounded-sm">
              <h3 className="text-lg font-medium mb-4" data-testid="text-value-timeless-title">
                Timeless Design
              </h3>
              <p className="text-muted-foreground" data-testid="text-value-timeless-desc">
                Our designs focus on clean lines, perfect proportions, and versatile pieces 
                that transcend seasonal trends.
              </p>
            </div>
            <div className="p-6 border border-border rounded-sm">
              <h3 className="text-lg font-medium mb-4" data-testid="text-value-transparency-title">
                Transparency
              </h3>
              <p className="text-muted-foreground" data-testid="text-value-transparency-desc">
                We believe in complete transparency about our materials, production processes, 
                and the people who make our clothes.
              </p>
            </div>
          </div>
        </section>

        {/* Team */}
        <section>
          <h2 className="text-2xl font-light tracking-wide mb-8 text-center" data-testid="text-team-title">
            Our Team
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-4 bg-muted rounded-full"></div>
              <h3 className="text-lg font-medium mb-2" data-testid="text-team-member-1-name">
                Sofia Chen
              </h3>
              <p className="text-muted-foreground text-sm" data-testid="text-team-member-1-role">
                Founder & Creative Director
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-4 bg-muted rounded-full"></div>
              <h3 className="text-lg font-medium mb-2" data-testid="text-team-member-2-name">
                Marcus Rodriguez
              </h3>
              <p className="text-muted-foreground text-sm" data-testid="text-team-member-2-role">
                Head of Sustainability
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-4 bg-muted rounded-full"></div>
              <h3 className="text-lg font-medium mb-2" data-testid="text-team-member-3-name">
                Elena Novak
              </h3>
              <p className="text-muted-foreground text-sm" data-testid="text-team-member-3-role">
                Lead Designer
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
