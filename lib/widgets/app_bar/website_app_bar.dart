import 'package:flutter/material.dart';

import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';

import 'package:monti_pallidi_website/widgets/app_bar/activities_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/book_now_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/contact_us_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/home_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/language_select.dart';
import 'package:monti_pallidi_website/widgets/app_bar/logo_group.dart';
import 'package:monti_pallidi_website/widgets/app_bar/rifugio_button.dart';
import 'package:monti_pallidi_website/widgets/pages/pages.dart';

class WebsiteAppBar extends StatefulWidget {
  final GoRouterState state;
  final AppBarState appBarState;
  final TabController tabController;

  const WebsiteAppBar({
    super.key,
    required this.state,
    required this.appBarState,
    required this.tabController,
  });

  @override
  State<StatefulWidget> createState() => _WebsiteAppBarState();
}

class _WebsiteAppBarState extends State<WebsiteAppBar>
    with SingleTickerProviderStateMixin {
  late final AnimationController _animationController = AnimationController(
    value: 0,
    duration: const Duration(milliseconds: 450),
    reverseDuration: const Duration(milliseconds: 500),
    vsync: this,
  );
  late final Animation<double> _animation = CurvedAnimation(
    parent: _animationController,
    curve: const Interval(0.0, 1.0, curve: Curves.easeInOutCubicEmphasized),
    reverseCurve: const Interval(0.0, 1.0, curve: Cubic(0.3, 0.0, 0.8, 0.15)),
  );
  late final Animation<Offset> _offsetAnimation = Tween<Offset>(
    begin: const Offset(0, 0),
    end: const Offset(0, -1),
  ).animate(_animation);

  @override
  void didUpdateWidget(covariant WebsiteAppBar oldWidget) {
    if (widget.appBarState != oldWidget.appBarState) {
      if (widget.appBarState == AppBarState.hidden) {
        _animationController.forward();
      } else {
        _animationController.reverse();
      }
    }
    super.didUpdateWidget(oldWidget);
  }

  @override
  void dispose() {
    _animationController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    final mediaQuery = MediaQuery.of(context);
    final isMobile = mediaQuery.isMobile;
    final isDark = widget.state.fullPath == '/activities' &&
        widget.appBarState != AppBarState.collapsed;

    return AnimatedBuilder(
      animation: _animationController,
      builder: (context, _) => FractionalTranslation(
        translation: _offsetAnimation.value,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 200),
          curve: Curves.easeInOut,
          decoration: BoxDecoration(
            color: isDark
                ? Colors.transparent
                : ElevationOverlay.applySurfaceTint(
                    colorScheme.surface,
                    colorScheme.surfaceTint,
                    widget.appBarState == AppBarState.collapsed ? 5 : 0,
                  ),
          ),
          width: double.infinity,
          height: widget.appBarState != AppBarState.expanded
              ? mediaQuery.collapsedAppBarHeight
              : mediaQuery.expandedAppBarHeight,
          child: Container(
            padding: const EdgeInsets.all(16),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                const LogoGroup(),
                ConstrainedBox(
                  constraints: BoxConstraints(
                      maxWidth: MediaQuery.of(context).size.width -
                          (!isMobile ? 400 : 0)),
                  child: Wrap(
                    crossAxisAlignment: WrapCrossAlignment.center,
                    children: [
                      if (!isMobile) ...[
                        HomeButton(isDark: isDark),
                        const SizedBox(width: 16),
                        RifugioButton(
                          state: widget.state,
                          isDark: isDark,
                          onNavigationClick: () {
                            widget.tabController.animateTo(0);
                          },
                        ),
                        const SizedBox(width: 16),
                        ActivitiesButton(
                          state: widget.state,
                          isDark: isDark,
                          onNavigationClick: () {
                            widget.tabController.animateTo(1);
                          },
                        ),
                        const SizedBox(width: 16),
                        ContactUsButton(
                          state: widget.state,
                          isDark: isDark,
                          onNavigationClick: () {
                            widget.tabController.animateTo(2);
                          },
                        ),
                        const SizedBox(width: 16),
                        const LanguageSelect(),
                        const SizedBox(width: 32),
                        BookNowButton(isDark: isDark),
                        const SizedBox(width: 64),
                      ] else ...[
                        DrawerButton(
                          style: isDark
                              ? TextButton.styleFrom(
                                  foregroundColor: colorScheme.onPrimary)
                              : null,
                          onPressed: () {
                            Scaffold.of(context).openEndDrawer();
                          },
                        ),
                        const SizedBox(width: 16),
                      ],
                    ],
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
