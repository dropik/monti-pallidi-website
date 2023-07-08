import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';
import 'package:monti_pallidi_website/utils.dart';
import 'package:monti_pallidi_website/widgets/pages/constrainted_section.dart';

class ActivitiesSection extends StatelessWidget {
  const ActivitiesSection({super.key});

  @override
  Widget build(BuildContext context) {
    final appLocalizations = AppLocalizations.of(context);
    final theme = Theme.of(context);
    final displaySmall = theme.textTheme.displaySmall?.copyWith(
      color: theme.colorScheme.onSurface,
    );
    final mediaQuery = MediaQuery.of(context);
    final isMobile = mediaQuery.isMobile;

    return ConstraintedSection(
      child: Container(
        padding: EdgeInsets.only(top: 96, bottom: !isMobile ? 16 : 0),
        constraints: const BoxConstraints(maxWidth: 1500),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1000),
              child: Text(
                appLocalizations.activities_section_headline,
                style: displaySmall,
                textAlign: TextAlign.center,
              ),
            ),
            const SizedBox(height: 140),
            LayoutBuilder(
              builder: (context, constraints) {
                var givenWidth = constraints.maxWidth;
                var columnCount = !isMobile
                    ? 3
                    : (mediaQuery.size.width >= mediaQuery.size.height ? 2 : 1);
                var columnWidth = givenWidth / columnCount;
                var imageHeight = columnWidth / 4 * 3;

                return Column(
                  children: [
                    _AdaptiveRow(
                      children: [
                        Expanded(
                          child: ActivityCard(
                            title: appLocalizations.activities_trekking_title,
                            image: 'images/trekking.jpg',
                            description: appLocalizations
                                .activities_trekking_description,
                            externalUrl:
                                'https://www.fassa.com/it/cosa-fare/trekking-e-passeggiate',
                            imageHeight: imageHeight * (!isMobile ? 1.5 : 1),
                          ),
                        ),
                      ],
                    ),
                    _AdaptiveRow(
                      children: [
                        Expanded(
                          flex: 2,
                          child: ActivityCard(
                            title: appLocalizations.activities_cycling_title,
                            image: 'images/cycling.webp',
                            description:
                                appLocalizations.activities_cycling_description,
                            externalUrl:
                                'https://www.fassa.com/it/cosa-fare/bici-e-mountain-bike/percorsi-bici-da-corsa',
                            imageHeight: imageHeight,
                            cardContentHeight: 240,
                          ),
                        ),
                        Expanded(
                          flex: 1,
                          child: ActivityCard(
                            title: appLocalizations.activities_ferratata_title,
                            image: 'images/ferrate.webp',
                            description: appLocalizations
                                .activities_ferratata_description,
                            externalUrl:
                                'https://www.fassa.com/it/cosa-fare/attivita-e-sport/guide-alpine-e-accompagnatori',
                            imageHeight: imageHeight,
                            cardContentHeight: 240,
                          ),
                        ),
                      ],
                    ),
                    _AdaptiveRow(
                      children: [
                        Expanded(
                          flex: 1,
                          child: ActivityCard(
                            title: appLocalizations.activities_climging_title,
                            image: 'images/climbing.jpg',
                            description: appLocalizations
                                .activities_climging_description,
                            externalUrl:
                                'https://www.fassa.com/it/cosa-fare/attivita-e-sport/guide-alpine-e-accompagnatori',
                            imageHeight: imageHeight,
                            cardContentHeight: 180,
                          ),
                        ),
                        Expanded(
                          flex: 2,
                          child: ActivityCard(
                            title:
                                appLocalizations.activities_mountainbike_title,
                            image: 'images/mountain_bike.webp',
                            description: appLocalizations
                                .activities_mountainbike_description,
                            externalUrl:
                                'https://www.fassa.com/it/cosa-fare/bici-e-mountain-bike/percorsi-mountain-bike',
                            imageHeight: imageHeight,
                            cardContentHeight: 180,
                          ),
                        ),
                      ],
                    ),
                    _AdaptiveRow(
                      children: [
                        Expanded(
                          flex: 2,
                          child: ActivityCard(
                            title: appLocalizations.activities_ski_title,
                            image: 'images/ski.jpg',
                            description:
                                appLocalizations.activities_ski_description,
                            externalUrl:
                                'https://www.fassa.com/it/piste-e-impianti/skiarea',
                            imageHeight: imageHeight,
                            cardContentHeight: 160,
                          ),
                        ),
                        Expanded(
                          flex: 1,
                          child: ActivityCard(
                            title: appLocalizations.activities_marmots_title,
                            image: 'images/marmots.png',
                            description:
                                appLocalizations.activities_marmots_description,
                            externalUrl:
                                'https://www.viaggiosenzascalo.it/dove-incontrare-le-marmotte-in-val-di-fassa-e-vivere-unesperienza-incredibile/',
                            imageHeight: imageHeight,
                            cardContentHeight: 160,
                          ),
                        ),
                      ],
                    ),
                    _AdaptiveRow(
                      children: [
                        Expanded(
                          flex: 1,
                          child: ActivityCard(
                            title: appLocalizations.activities_paraglide_title,
                            image: 'images/paragliding.jpg',
                            description: appLocalizations
                                .activities_paraglide_description,
                            externalUrl: 'https://fassafly.com/',
                            imageHeight: imageHeight,
                            cardContentHeight: 160,
                          ),
                        ),
                        Expanded(
                          flex: 2,
                          child: ActivityCard(
                            title: appLocalizations.activities_walks_title,
                            image: 'images/walks.jpg',
                            description:
                                appLocalizations.activities_walks_description,
                            externalUrl:
                                'https://www.fassa.com/it/cosa-fare/trekking-e-passeggiate/percorsi-a-piedi',
                            imageHeight: imageHeight,
                            cardContentHeight: 160,
                          ),
                        ),
                      ],
                    ),
                  ],
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}

class ActivityCard extends StatelessWidget {
  const ActivityCard({
    Key? key,
    required this.title,
    required this.image,
    required this.description,
    required this.externalUrl,
    required this.imageHeight,
    this.cardContentHeight,
  }) : super(key: key);

  final String title;
  final String image;
  final String description;
  final String externalUrl;
  final double imageHeight;
  final double? cardContentHeight;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final headlineMedium = theme.textTheme.headlineMedium?.copyWith(
      color: theme.colorScheme.onSurface,
    );
    final bodyMedium = theme.textTheme.bodyMedium?.copyWith(
      color: theme.colorScheme.onSurface,
    );
    final appLocalizations = AppLocalizations.of(context);
    final isMobile = MediaQuery.of(context).isMobile;

    final cardBodyWidgets = <Widget>[
      Container(
        constraints: const BoxConstraints(maxWidth: 750),
        child: Text(
          description,
          style: bodyMedium,
        ),
      ),
      if (!isMobile) ...[
        const SizedBox(height: 8),
      ] else ...[
        const SizedBox(height: 32),
      ],
      Align(
        alignment: Alignment.centerRight,
        child: TextButton(
          onPressed: () {
            goToExternal(externalUrl);
          },
          style: TextButton.styleFrom(
            fixedSize: const Size.fromHeight(40),
            padding: const EdgeInsets.only(left: 16, right: 24),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.open_in_new_outlined, size: 18),
              const SizedBox(width: 12),
              Text(appLocalizations.activities_goto_text),
            ],
          ),
        ),
      ),
    ];

    return Card(
      clipBehavior: Clip.hardEdge,
      shadowColor: Colors.transparent,
      child: Column(
        children: [
          Container(
            clipBehavior: Clip.hardEdge,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(12),
            ),
            child: LayoutBuilder(
              builder: (context, constraints) => SizedBox(
                width: constraints.maxWidth,
                height: imageHeight,
                child: Image.asset(
                  image,
                  fit: BoxFit.cover,
                ),
              ),
            ),
          ),
          Container(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: headlineMedium,
                ),
                const SizedBox(height: 32),
                Container(
                  constraints: !isMobile && cardContentHeight != null
                      ? BoxConstraints(maxHeight: cardContentHeight!)
                      : null,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: cardBodyWidgets,
                  ),
                ),
              ],
            ),
          )
        ],
      ),
    );
  }
}

class _AdaptiveRow extends StatelessWidget {
  const _AdaptiveRow({
    Key? key,
    required this.children,
  }) : super(key: key);

  final List<Widget> children;

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).isMobile;

    if (!isMobile) {
      return Row(
        mainAxisSize: MainAxisSize.max,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: children,
      );
    } else {
      return Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: children.map((e) => Row(children: [e])).toList(),
      );
    }
  }
}
