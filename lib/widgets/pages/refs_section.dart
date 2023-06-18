import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';
import 'package:monti_pallidi_website/widgets/pages/constrainted_section.dart';
import 'package:monti_pallidi_website/utils.dart';

class RefsSection extends StatelessWidget {
  const RefsSection({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;

    return SizedBox(
      width: double.infinity,
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: colorScheme.inverseSurface,
        ),
        child: ConstraintedSection(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
            child: _AdaptiveRow(
              rowMainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                _AdaptiveRow(
                  children: [
                    IconButton(
                      onPressed: () {
                        goToExternal('https://www.fassa.com/');
                      },
                      hoverColor: Colors.transparent,
                      focusColor: Colors.transparent,
                      highlightColor: Colors.transparent,
                      splashColor: Colors.transparent,
                      disabledColor: Colors.transparent,
                      icon: Image.asset(
                        'images/val_di_fassa.png',
                        width: 58,
                        height: 80,
                      ),
                    ),
                    const SizedBox(width: 64, height: 32),
                    IconButton(
                      onPressed: () {
                        goToExternal('https://www.visittrentino.info/');
                      },
                      hoverColor: Colors.transparent,
                      focusColor: Colors.transparent,
                      highlightColor: Colors.transparent,
                      splashColor: Colors.transparent,
                      disabledColor: Colors.transparent,
                      icon: Image.asset(
                        'images/trentino.png',
                        width: 121,
                        height: 40,
                      ),
                    ),
                    const SizedBox(width: 64, height: 32),
                    IconButton(
                      onPressed: () {
                        goToExternal('https://www.dolomitisuperski.com/');
                      },
                      hoverColor: Colors.transparent,
                      focusColor: Colors.transparent,
                      highlightColor: Colors.transparent,
                      splashColor: Colors.transparent,
                      disabledColor: Colors.transparent,
                      icon: Image.asset(
                        'images/superski.png',
                        width: 150,
                        height: 38,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 64),
                IconButton(
                  onPressed: () {
                    goToExternal(
                        'https://www.facebook.com/rifugiomontipallidi/');
                  },
                  icon: Icon(
                    Icons.facebook,
                    color: colorScheme.onInverseSurface,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _AdaptiveRow extends StatelessWidget {
  final MainAxisAlignment rowMainAxisAlignment;
  final List<Widget> children;

  const _AdaptiveRow({
    this.rowMainAxisAlignment = MainAxisAlignment.start,
    required this.children,
  });

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).isMobile;

    if (!isMobile) {
      return Row(
        mainAxisAlignment: rowMainAxisAlignment,
        children: children,
      );
    } else {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: children,
      );
    }
  }
}
