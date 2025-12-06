# CLAUDE.md - Active Record Association Methods Lab

## Project Overview

This is an educational Ruby lab designed to teach ActiveRecord associations and association methods. The project demonstrates a music domain with three main models: Artists, Songs, and Genres, connected through ActiveRecord associations.

**Project Type**: Educational Lab / Learning Exercise
**Primary Focus**: ActiveRecord associations, macros, and association methods
**Language**: Ruby
**Framework**: ActiveRecord 4.2
**Testing**: RSpec

## Repository Structure

```
Active-Record-Association-Methods-v-000/
├── app/
│   └── models/              # Model classes (Artist, Song, Genre)
│       ├── artist.rb
│       ├── song.rb
│       └── genre.rb
├── config/
│   └── environment.rb       # Application configuration and setup
├── db/
│   ├── migrate/             # Database migrations
│   │   ├── 01_create_songs.rb
│   │   ├── 02_create_artists.rb
│   │   ├── 03_create_genres.rb
│   │   ├── 04_add_artist_to_songs.rb
│   │   └── 05_add_genre_to_songs.rb
│   ├── seeds.rb             # Seed data for development
│   └── schema.rb            # Database schema (auto-generated)
├── lib/
│   └── support/             # Database connection helpers
│       ├── connection_adapter.rb
│       └── db_registry.rb
├── spec/
│   ├── models/              # RSpec test files
│   │   ├── 01_song_spec.rb
│   │   ├── 02_artist_spec.rb
│   │   ├── 03_genre_spec.rb
│   │   ├── 04_song_association_spec.rb
│   │   ├── 05_artist_association_spec.rb
│   │   ├── 06_genre_association_spec.rb
│   │   ├── 07_artist_methods_spec.rb
│   │   ├── 08_genre_methods_spec.rb
│   │   └── 09_song_methods_spec.rb
│   └── spec_helper.rb       # RSpec configuration
├── Gemfile                  # Ruby dependencies
├── Rakefile                 # Rake tasks
└── README.md                # Lab instructions
```

## Domain Model & Associations

### Database Schema

**songs** table:
- `id` (integer, primary key)
- `name` (string)
- `artist_id` (integer, foreign key)
- `genre_id` (integer, foreign key)

**artists** table:
- `id` (integer, primary key)
- `name` (string)

**genres** table:
- `id` (integer, primary key)
- `name` (string)

### Association Relationships

```ruby
# Song Model (app/models/song.rb)
class Song < ActiveRecord::Base
  belongs_to :artist
  belongs_to :genre
end

# Artist Model (app/models/artist.rb)
class Artist < ActiveRecord::Base
  has_many :songs
  has_many :genres, through: :songs
end

# Genre Model (app/models/genre.rb)
class Genre < ActiveRecord::Base
  has_many :songs
  has_many :artists, through: :songs
end
```

**Relationship Summary**:
- Artists have many Songs; Songs belong to an Artist
- Artists have many Genres through Songs (many-to-many)
- Songs belong to a Genre
- Genres have many Songs
- Genres have many Artists through Songs (many-to-many)

## Key Files Explained

### config/environment.rb
Central configuration file that:
- Loads Bundler and requires all gems
- Requires ActiveRecord and Rake
- Auto-loads all model files from `app/models/`
- Auto-loads support files from `lib/support/`
- Establishes database connection based on environment (test/development/production)
- Disables migration verbosity in test mode

### lib/support/db_registry.rb
Manages database connections across environments:
- **test**: `db/playlister-test.db`
- **development**: `db/playlister-development.db`
- **production**: `db/playlister-production.db`

Environment is controlled by `PLAYLISTER_ENV` environment variable.

### Rakefile
Provides rake tasks including:
- `rake db:migrate` - Run database migrations
- `rake db:seed` - Load seed data
- `rake console` - Open Pry console with environment loaded
- All sinatra-activerecord tasks

### spec/spec_helper.rb
RSpec configuration that:
- Sets environment to test mode
- Runs migrations before test suite
- Configures DatabaseCleaner with transaction strategy
- Cleans database between tests

## Development Workflow

### Initial Setup

```bash
# Install dependencies
bundle install

# Run migrations to create database tables
rake db:migrate

# (Optional) Load seed data
rake db:seed
```

### Running Tests

```bash
# Run all tests
rspec

# Run specific test file
rspec spec/models/01_song_spec.rb

# Run tests matching a pattern
rspec spec/models/*_association_spec.rb
```

### Interactive Console

```bash
# Open Pry console with environment loaded
rake console
```

In console:
```ruby
# Create records
adele = Artist.create(name: "Adele")
hello = Song.create(name: "Hello")

# Use association methods
hello.artist = adele
hello.artist.name  # => "Adele"

# Add songs to artist
adele.songs << Song.create(name: "Rolling in the Deep")
adele.songs.count  # => 2
```

## Coding Conventions & Patterns

### Model Method Patterns

The lab teaches writing custom methods that leverage ActiveRecord associations:

```ruby
class Artist
  # Pattern: Use self to access association methods
  def get_first_song
    self.songs.first
  end

  # Pattern: Chain ActiveRecord methods
  def song_count
    self.songs.count
  end

  # Pattern: Access nested associations through joins
  def get_genre_of_first_song
    self.genres.first
  end
end
```

### Association Method Examples

Common patterns found in the codebase:

```ruby
# Direct association access
song.artist          # Returns Artist object
song.genre           # Returns Genre object

# Collection methods
artist.songs         # Returns array of Song objects
artist.songs.count   # Count songs
artist.songs << song # Add song to collection

# Through associations
artist.genres        # Returns genres through songs
genre.artists        # Returns artists through songs

# Chaining
song.genre.name      # Access attributes through association
artist.songs.first   # Get first song

# Finding/creating
Artist.find_or_create_by(name: "Drake")
```

### Testing Patterns

Specs follow this structure:

```ruby
describe 'ModelName Methods' do
  before do
    # Set up test data
    @artist = Artist.create(name: "Prince")
    @song = Song.create(name: "Song Title")
    @artist.songs << @song
  end

  describe '#method_name' do
    it 'describes expected behavior' do
      expect(@artist.method_name).to eq(expected_value)
    end
  end
end
```

## AI Assistant Guidelines

### When Working on This Repository

1. **Read Before Writing**
   - Always read existing model files before suggesting changes
   - Check spec files to understand expected behavior
   - Review migrations to understand database structure

2. **Testing Requirements**
   - Run migrations before running tests: `rake db:migrate`
   - Run full test suite after making changes: `rspec`
   - Tests are numbered (01-09) to indicate execution order
   - All tests should pass before considering work complete

3. **Code Style**
   - Use `self` explicitly when calling association methods within instance methods
   - Keep methods simple and focused on leveraging ActiveRecord associations
   - Follow existing patterns in the codebase
   - Use Ruby idioms (e.g., `.map`, `.count`, `.first`)

4. **Common Tasks**

   **Adding a new method to a model**:
   ```ruby
   # 1. Read the spec to understand requirements
   # 2. Read the model file
   # 3. Implement using association methods
   # 4. Run specific test: rspec spec/models/XX_model_methods_spec.rb
   ```

   **Debugging associations**:
   ```bash
   # Use rake console to test associations interactively
   rake console

   # In console:
   artist = Artist.first
   artist.songs           # Check association
   artist.songs.count     # Verify count
   artist.genres          # Check through association
   ```

   **Database issues**:
   ```bash
   # Reset database
   rake db:drop           # May not be available
   rake db:migrate
   rake db:seed
   ```

5. **Do NOT**
   - Modify migration files after they've been run
   - Add complex business logic beyond association method usage
   - Change database schema without corresponding migrations
   - Add gems without checking educational context
   - Over-engineer solutions - this is a learning lab

6. **Common Pitfalls**
   - Forgetting to use `self` in instance methods
   - Trying to access associations before they're saved/persisted
   - Not understanding the difference between `has_many` and `has_many through`
   - Confusing `belongs_to` (single object) vs `has_many` (collection)

### Test-Driven Development Approach

This lab is designed to be completed test-by-test:

1. Run `rspec` to see failing tests
2. Read the test description to understand what's needed
3. Implement the minimal code to make that test pass
4. Run tests again to verify
5. Move to next failing test

Test files are numbered to suggest an order:
- 01-03: Basic model creation
- 04-06: Association setup
- 07-09: Custom methods using associations

### Environment Variables

- `PLAYLISTER_ENV`: Controls database environment (test/development/production)
  - Set to "test" in spec_helper.rb
  - Defaults to "development" in Rakefile

### Database Management

- Migrations are run automatically in test environment (spec_helper.rb:8)
- DatabaseCleaner maintains clean state between tests
- Each environment has its own SQLite database file
- Schema.rb is auto-generated - don't edit manually

## Quick Reference

### Essential Commands

```bash
bundle install          # Install dependencies
rake db:migrate         # Run migrations
rake db:seed           # Load seed data
rake console           # Interactive console
rspec                  # Run all tests
rspec spec/models/     # Run model tests only
```

### Common ActiveRecord Methods Available

From associations defined in models:

```ruby
# Song methods
song.artist            # Get associated artist
song.artist = artist   # Set artist
song.genre             # Get associated genre
song.genre = genre     # Set genre

# Artist methods
artist.songs           # Get all songs
artist.songs << song   # Add a song
artist.songs.count     # Count songs
artist.genres          # Get genres through songs

# Genre methods
genre.songs            # Get all songs
genre.artists          # Get artists through songs
genre.songs.count      # Count songs
```

## Learning Objectives

This lab teaches:

1. How ActiveRecord associations work (`belongs_to`, `has_many`, `has_many through`)
2. Methods automatically available from association macros
3. Writing custom methods that leverage association methods
4. Using `self` to access instance associations
5. Chaining ActiveRecord methods
6. Working with many-to-many relationships through join tables

## Dependencies

See Gemfile for complete list:
- **activerecord** (~> 4.2) - ORM framework
- **sqlite3** - Database
- **rspec** - Testing framework
- **pry** - Debugging/console
- **sinatra-activerecord** - Rake tasks for migrations
- **rake** - Task runner
- **database_cleaner** - Test database management

## Additional Notes

- This is a learning lab from Learn.co
- Focus is on understanding association patterns, not production-ready code
- Keep solutions simple and educational
- Database uses SQLite3 (file-based, no server needed)
- ActiveRecord 4.2 is older but sufficient for learning core concepts

## For AI Assistants: Task Completion Checklist

When asked to implement features or fix bugs:

- [ ] Read the relevant spec file(s) to understand requirements
- [ ] Read the current model file(s)
- [ ] Review database schema/migrations if needed
- [ ] Implement changes using ActiveRecord association patterns
- [ ] Run migrations if database changes needed: `rake db:migrate`
- [ ] Run tests to verify: `rspec`
- [ ] Ensure all tests pass
- [ ] Verify code follows existing patterns and style
- [ ] Check that solution is appropriately simple for educational context

## Version Information

- **Ruby**: Compatible with Ruby 2.x+ (specific version not locked)
- **ActiveRecord**: 4.2.x
- **Database**: SQLite3
- **Last Updated**: December 2025 (analysis date)
